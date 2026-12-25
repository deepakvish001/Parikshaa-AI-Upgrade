#include <bits/stdc++.h>
using namespace std;

// parent[i], length[i] describe the line above pole i (i = 2..n). Return {size, start}.
pair<int, int> longestRun(int n, const vector<int>& parent, const vector<int>& length, int budget, const vector<int>& request) {
    vector<int> size(n + 1, 1), place(n + 1, 0), room(n + 1, 1), nodeAt(n, 1), far(n + 1, 0);
    vector<vector<int>> low(1, vector<int>(n, 0));
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        far[i] = far[p] + length[i];
        place[i] = room[p];
        room[p] += size[i];
        room[i] = place[i] + 1;
        nodeAt[place[i]] = i;
        low[0][place[i]] = place[p];
    }
    for (int k = 1; (1 << k) <= n; k++) {
        low.emplace_back(n - (1 << k) + 1);
        for (int i = 0; i + (1 << k) <= n; i++) low[k][i] = min(low[k - 1][i], low[k - 1][i + (1 << (k - 1))]);
    }
    auto span = [&](int x, int y) {
        if (x == y) return 0;
        if (x > y) swap(x, y);
        int k = __lg(y - x);
        int top = nodeAt[min(low[k][x + 1], low[k][y - (1 << k) + 1])];
        return far[nodeAt[x]] + far[nodeAt[y]] - 2 * far[top];
    };
    vector<int> tree(n + 1, 0), copies(n, 0);
    auto mark = [&](int x, int delta) {
        for (int i = x + 1; i <= n; i += i & -i) tree[i] += delta;
    };
    auto before = [&](int x) {
        int total = 0;
        for (; x > 0; x &= x - 1) total += tree[x];
        return total;
    };
    auto nth = [&](int k) {
        int pos = 0;
        for (int bit = 1 << 16; bit > 0; bit >>= 1)
            if (pos + bit <= n && tree[pos + bit] < k) {
                pos += bit;
                k -= tree[pos];
            }
        return pos;
    };
    auto extra = [&](int x, int others) {
        if (others == 0) return 0;
        int r = before(x);
        int left = nth(r ? r : others), right = nth(r < others ? r + 1 : 1);
        return span(left, x) + span(x, right) - span(left, right);
    };
    int present = 0, best = 0, start = 0, first = 0;
    long long circle = 0;
    for (int last = 0; last < (int)request.size(); last++) {
        int x = place[request[last]];
        if (copies[x] == 0) {
            circle += extra(x, present);
            mark(x, 1);
            present++;
        }
        copies[x]++;
        while (circle > 2LL * budget) {
            int y = place[request[first++]];
            --copies[y];
            if (y >= 0) {
                mark(y, -1);
                present--;
                circle -= extra(y, present);
            }
        }
        if (last - first + 1 > best) {  // viz: window
            best = last - first + 1;
            start = first + 1;
        }
    }
    return {best, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, budget;
    cin >> n >> m >> budget;
    vector<int> parent(n + 1, 0), length(n + 1, 0), request(m);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    for (int& pole : request) cin >> pole;
    auto [best, start] = longestRun(n, parent, length, budget, request);
    cout << best << ' ' << start << '\n';
    return 0;
}

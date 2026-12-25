#include <bits/stdc++.h>
using namespace std;

// An event is {type, v, L} (L is 0 for types 2 and 3). Return the totals of the type 2 events.
vector<long long> storeTotals(int n, const vector<int>& parent, const vector<long long>& cap, const vector<array<long long, 3>>& events) {
    vector<vector<int>> kids(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    vector<int> order, stack{1}, tin(n + 1), sz(n + 1, 1);
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        order.push_back(v);
        tin[v] = order.size();
        for (int i = (int)kids[v].size() - 1; i >= 0; i--) stack.push_back(kids[v][i]);
    }
    for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
    vector<long long> room(n + 1), held(n + 1, 0), have(n + 1, 0), answers;
    for (int i = 1; i <= n; i++) room[i] = i & -i;
    int top = 1;
    while (top * 2 <= n) top *= 2;
    auto add = [&](vector<long long>& tree, int i, long long value) {
        for (; i <= n; i += i & -i) tree[i] += value;
    };
    auto total = [&](const vector<long long>& tree, int i) {
        long long result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    };
    auto nextOpen = [&](int pos) {
        long long k = total(room, pos - 1) + 1;
        int at = 0;
        for (int step = top; step > 0; step >>= 1) {
            if (at + step <= n && room[at + step] < k) {
                at += step;
                k -= room[at];
            }
        }
        return at + 1;
    };
    for (const auto& e : events) {
        int kind = e[0], v = e[1];
        int left = e[2];
        int first = tin[v], after = tin[v] + sz[v];
        if (kind == 1) {
            int pos = first;
            while (left > 0) {
                pos = nextOpen(pos);
                if (pos >= after) break;
                int u = order[pos - 1];
                long long give = min((long long)left, cap[u] - have[u]);
                have[u] += give;  // viz: fill
                left -= give;
                add(held, pos, give);
                if (have[u] == cap[u]) {
                    add(room, pos, -1);
                    pos++;
                }
            }
        } else if (kind == 2) {
            answers.push_back(total(held, after - 1) - total(held, first - 1));  // viz: ask
        } else if (have[v] > 0) {
            if (have[v] == cap[v]) add(room, first, 1);
            add(held, first, -have[v]);
            have[v] = 0;  // viz: empty
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    vector<long long> cap(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int v = 1; v <= n; v++) cin >> cap[v];
    vector<array<long long, 3>> events(q);
    for (auto& e : events) {
        e = {0, 0, 0};
        cin >> e[0] >> e[1];
        if (e[0] == 1) cin >> e[2];
    }
    for (long long a : storeTotals(n, parent, cap, events)) cout << a << '\n';
}

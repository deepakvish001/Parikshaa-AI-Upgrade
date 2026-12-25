#include <bits/stdc++.h>
using namespace std;

// An event is {type, x}: a village for type 1, k for type 2. Return the answers of the type 2 events.
vector<int> campStops(int n, const vector<int>& parent, const vector<array<int, 2>>& events) {
    vector<vector<int>> kids(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    vector<int> order, stack{1}, tin(n + 1), sz(n + 1, 1);
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        tin[v] = order.size();
        order.push_back(v);
        for (int i = (int)kids[v].size() - 1; i >= 0; i--) stack.push_back(kids[v][i]);
    }
    for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
    int base = 1;
    while (base < n) base *= 2;
    vector<int> low(2 * base, 1000000), count(2 * base, 0), extra(2 * base, 0), answers;
    for (int i = 0; i < n; i++) {
        low[base + i] = 0;
        count[base + i] = 1;
    }
    auto pull = [&](int i) {
        int a = low[2 * i], b = low[2 * i + 1];
        low[i] = min(a, b) + extra[i];
        count[i] = (a <= b ? count[2 * i] : 0) + (b <= a ? count[2 * i + 1] : 0);
    };
    for (int i = base - 1; i > 0; i--) pull(i);
    auto apply = [&](int i, int delta) {
        low[i] += delta;
        extra[i] += delta;
    };
    auto cover = [&](int left, int right, int delta) {
        int first = left + base, last = right + base - 1;
        for (int a = first, b = last + 1; a < b; a >>= 1, b >>= 1) {
            if (a & 1) apply(a++, delta);
            if (b & 1) apply(--b, delta);
        }
        for (int i = first >> 1; i > 0; i >>= 1) pull(i);
        for (int i = last >> 1; i > 0; i >>= 1) pull(i);
    };
    vector<char> closed(n + 1, 0);
    for (const auto& [kind, x] : events) {
        if (kind == 1) {
            closed[x] ^= 1;
            cover(tin[x], tin[x] + sz[x], closed[x] ? 1 : -1);  // viz: road
        } else {
            if (x > count[1]) {
                answers.push_back(-1);
                continue;
            }
            int i = 1, want = 0, k = x;
            while (i < base) {
                want -= extra[i];
                i *= 2;
                if (low[i] != want) {
                    i++;
                } else if (count[i] < k) {
                    k -= count[i];
                    i++;
                }
            }
            answers.push_back(order[i - base]);  // viz: ask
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
    for (int v = 2; v <= n; v++) cin >> parent[v];
    vector<array<int, 2>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1];
    for (int a : campStops(n, parent, events)) cout << a << '\n';
}

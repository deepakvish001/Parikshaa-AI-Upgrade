#include <bits/stdc++.h>
using namespace std;

// parent[i] for i = 1..n-1 is the parent (0-based) of station i. Return n lengths.
vector<int> longestRuns(int n, const vector<int>& parent, const vector<int>& c) {
    vector<unordered_map<int, int>> store(n);
    vector<int> out(n, 1), big(n, -1), head(n, -1), nxt(n, -1);
    for (int i = n - 1; i >= 1; i--) { nxt[i] = head[parent[i]]; head[parent[i]] = i; }
    for (int v = n - 1; v >= 0; v--) {
        int heavy = -1;
        for (int u = head[v]; u >= 0; u = nxt[u])
            if (heavy < 0 || store[u].size() > store[heavy].size()) heavy = u;
        int top = 1;
        if (heavy >= 0) { store[v].swap(store[heavy]); top = out[heavy]; }
        auto& cur = store[v];
        auto add = [&](int x) {
            if (cur.count(x)) return;
            auto l = cur.find(x - 1);
            int left = l == cur.end() ? 0 : l->second;
            auto r = cur.find(x + 1);
            int right = r == cur.end() ? 0 : r->second;
            int size = left + 1 + right;
            cur[x] = size;
            cur[x - left] = size;
            cur[x + right] = size;
            if (x == c[v]) top = max(top, size);
        };
        add(c[v]);
        for (int u = head[v]; u >= 0; u = nxt[u]) {
            if (u == heavy) continue;
            for (auto& kv : store[u]) add(kv.first);
            unordered_map<int, int>().swap(store[u]);
        }
        out[v] = top;  // viz: done
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n), parent(n, 0);
    for (int& x : c) cin >> x;
    for (int i = 1; i < n; i++) { cin >> parent[i]; parent[i]--; }
    vector<int> out = longestRuns(n, parent, c);
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}

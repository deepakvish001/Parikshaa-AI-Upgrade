#include <bits/stdc++.h>
using namespace std;

int longestRun(int n, int k, const vector<int>& u, const vector<int>& v, const vector<int>& len, const vector<int>& old) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int e = 0; e < n - 1; e++) {
        adj[u[e]].push_back({v[e], e});
        adj[v[e]].push_back({u[e], e});
    }
    vector<char> gone(n + 1, 0);
    vector<int> up(n + 1, 0), pe(n + 1, 0), sz(n + 1, 0), part;
    auto walk = [&](int root, int parent) {
        up[root] = parent;
        part.assign(1, root);
        for (size_t i = 0; i < part.size(); i++) {
            int x = part[i];
            for (auto [y, e] : adj[x])
                if (y != up[x] && !gone[y]) {
                    up[y] = x;
                    pe[y] = e;
                    part.push_back(y);
                }
        }
    };
    auto centreOf = [&](int start) {
        walk(start, 0);
        for (int x : part) sz[x] = 1;
        for (int i = (int)part.size() - 1; i >= 0; i--) {
            int x = part[i];
            if (2 * sz[x] >= (int)part.size()) return x;
            sz[up[x]] += sz[x];
        }
        return start;
    };
    int best = 0;
    vector<int> used(n + 1, 0), far(n + 1, 0), todo(1, 1);
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        int c = centreOf(start);
        gone[c] = 1;
        int cap = min(k, (int)part.size()) + 1;
        vector<int> tree(cap + 1, -1);
        for (int i = 1; i <= cap; i += i & -i) tree[i] = 0;
        used[c] = far[c] = 0;
        for (auto [b, first] : adj[c]) {
            if (gone[b]) continue;
            pe[b] = first;
            walk(b, c);
            for (int x : part) {
                int o = used[up[x]] + old[pe[x]];
                int f = far[up[x]] + len[pe[x]];
                used[x] = o;
                far[x] = f;
                if (o <= k)
                    for (int i = o + 1; i <= cap; i += i & -i) tree[i] = max(tree[i], f);
            }
            for (int x : part) {
                used[x] = used[up[x]] + old[pe[x]];
                far[x] = far[up[x]] + len[pe[x]];
                int other = -1;
                for (int i = min(k - used[x] + 1, cap); i > 0; i -= i & -i) other = max(other, tree[i]);
                if (other >= 0 && far[x] + other > best) best = far[x] + other;  // viz: join
            }
            for (int x : part)
                if (used[x] <= k)
                    for (int i = used[x] + 1; i <= cap; i += i & -i) tree[i] = max(tree[i], far[x]);
            todo.push_back(b);
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> u(n - 1), v(n - 1), len(n - 1), old(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> len[i] >> old[i];
    cout << longestRun(n, k, u, v, len, old) << '\n';
    return 0;
}

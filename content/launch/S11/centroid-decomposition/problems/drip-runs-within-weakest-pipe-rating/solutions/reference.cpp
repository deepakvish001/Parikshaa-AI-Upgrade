#include <bits/stdc++.h>
using namespace std;

static long long safePairs(vector<pair<int, int>>& arms) {
    sort(arms.rbegin(), arms.rend());
    vector<int> keys;
    for (auto& a : arms) keys.push_back(a.second);
    sort(keys.begin(), keys.end());
    int size = keys.size();
    vector<int> tree(size + 1, 0);
    long long found = 0;
    for (auto [low, total] : arms) {
        for (int i = upper_bound(keys.begin(), keys.end(), low - total) - keys.begin(); i > 0; i -= i & -i) found += tree[i];
        for (int i = lower_bound(keys.begin(), keys.end(), total) - keys.begin() + 1; i <= size; i += i & -i) tree[i]++;
    }
    return found;
}
long long countRuns(int n, const vector<int>& u, const vector<int>& v, const vector<int>& f, const vector<int>& r) {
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
    long long ans = 0;
    vector<int> total(n + 1, 0), low(n + 1, 0), todo(1, 1);
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        int c = centreOf(start);
        gone[c] = 1;
        total[c] = 0;
        low[c] = 1 << 30;
        vector<pair<int, int>> arms{{1 << 30, 0}};
        for (auto [b, first] : adj[c]) {
            if (gone[b]) continue;
            pe[b] = first;
            walk(b, c);
            vector<pair<int, int>> own;
            for (int x : part) {
                total[x] = total[up[x]] + f[pe[x]];
                low[x] = min(low[up[x]], r[pe[x]]);
                if (total[x] <= low[x]) own.push_back({low[x], total[x]});
            }
            arms.insert(arms.end(), own.begin(), own.end());
            ans -= safePairs(own);
            todo.push_back(b);
        }
        ans += safePairs(arms);  // viz: centre
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n - 1), v(n - 1), f(n - 1), r(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> f[i] >> r[i];
    cout << countRuns(n, u, v, f, r) << '\n';
    return 0;
}

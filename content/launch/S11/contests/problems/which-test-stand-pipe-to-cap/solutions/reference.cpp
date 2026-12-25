#include <bits/stdc++.h>
using namespace std;

// pipes[i] = {u, v}. Return the numbers of the pipes that can be capped, in increasing order.
vector<int> cappablePipes(int n, const vector<pair<int, int>>& pipes) {
    int m = pipes.size();
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        adj[pipes[i].first].push_back({pipes[i].second, i});
        adj[pipes[i].second].push_back({pipes[i].first, i});
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), part(n + 1, 0), ptr(n + 1, 0), bridge(m, 0), sizes(1, 0);
    int timer = 0;
    for (int root = 1; root <= n; root++) {
        if (tin[root] || adj[root].empty()) continue;
        int name = sizes.size();
        long long total = 0;
        tin[root] = low[root] = ++timer;
        vector<pair<int, int>> stk = {{root, -1}};
        while (!stk.empty()) {
            auto [x, via] = stk.back();
            if (ptr[x] < (int)adj[x].size()) {
                auto [y, e] = adj[x][ptr[x]++];
                if (e == via) continue;
                if (tin[y]) low[x] = std::min(low[x], tin[y]);
                else {
                    tin[y] = low[y] = ++timer;
                    stk.push_back({y, e});
                }
            } else {
                stk.pop_back();
                part[x] = name;
                total += adj[x].size();
                if (!stk.empty()) {
                    int p = stk.back().first;
                    low[p] = std::min(low[p], low[x]);
                    bridge[via] = low[x] > tin[p];
                }
            }
        }
        sizes.push_back(total / 2);
    }
    int parts = sizes.size() - 1, odd = 0;
    for (int x = 1; x <= n; x++) odd += adj[x].size() % 2;
    vector<int> good;
    for (int i = 0; i < m; i++) {
        auto [u, v] = pipes[i];
        int left = odd;
        if (u != v) left += (adj[u].size() % 2 ? -1 : 1) + (adj[v].size() % 2 ? -1 : 1);
        bool joined;
        if (parts == 1) joined = !bridge[i] || adj[u].size() == 1 || adj[v].size() == 1;
        else joined = parts == 2 && sizes[part[u]] == 1;
        if (joined && left <= 2) {  // viz: judge
            good.push_back(i + 1);  // viz: keep
        }
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> pipes(m);
    for (auto& p : pipes) cin >> p.first >> p.second;
    vector<int> good = cappablePipes(n, pipes);
    cout << good.size() << '\n';
    for (size_t i = 0; i < good.size(); i++) cout << good[i] << (i + 1 < good.size() ? ' ' : '\n');
    return 0;
}

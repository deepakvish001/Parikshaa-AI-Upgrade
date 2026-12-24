#include <bits/stdc++.h>
using namespace std;

struct Rooted {
    vector<int> order, par, up;
};

Rooted rootTree(int n, int root, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    vector<vector<pair<int, int>>> g(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        int c = w.empty() ? 1 : w[i];
        g[u[i]].push_back({v[i], c});
        g[v[i]].push_back({u[i], c});
    }
    Rooted t{{root}, vector<int>(n + 1, 0), vector<int>(n + 1, 0)};
    for (size_t h = 0; h < t.order.size(); h++) {
        int x = t.order[h];
        for (auto [y, c] : g[x])
            if (y != t.par[x]) {
                t.par[y] = x;
                t.up[y] = c;
                t.order.push_back(y);
            }
    }
    return t;
}

pair<int, int> bestSite(int n, const vector<int>& sites, const vector<int>& u, const vector<int>& v,
                        const vector<int>& len) {
    vector<int> id(u.size());
    for (size_t i = 0; i < id.size(); i++) id[i] = (int)i + 1;
    Rooted t = rootTree(n, 1, u, v, id);
    vector<int> cost(n + 1, 0);
    for (int k = 1; k < n; k++) {
        int x = t.order[k], i = t.up[x] - 1;
        if (v[i] == t.par[x]) cost[1] += len[i];
    }
    for (int k = 1; k < n; k++) {
        int x = t.order[k], i = t.up[x] - 1;
        int step = u[i] == t.par[x] ? len[i] : -len[i];
        cost[x] = cost[t.par[x]] + step;  // viz: move
    }
    pair<int, int> best{cost[sites[0]], sites[0]};
    for (int s : sites) best = std::min(best, {cost[s], s});
    return {best.second, best.first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> sites(k), u(n - 1), v(n - 1), len(n - 1);
    for (int& s : sites) cin >> s;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> len[i];
    auto [site, metres] = bestSite(n, sites, u, v, len);
    cout << site << ' ' << metres << '\n';
    return 0;
}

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

int longestRun(int n, const vector<int>& meters, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    int start = meters[0], best = 0;
    for (int pass = 0; pass < 1; pass++) {
        Rooted t = rootTree(n, start, u, v, w);
        vector<int> dist(n + 1, 0);
        for (int i = 1; i < n; i++) {
            int x = t.order[i];
            dist[x] = dist[t.par[x]] + t.up[x];  // viz: go
        }
        for (int m : meters)
            if (dist[m] > best) {
                best = dist[m], start = m;
            }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> meters(k), u(n - 1), v(n - 1), w(n - 1);
    for (int& m : meters) cin >> m;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    cout << longestRun(n, meters, u, v, w) << '\n';
    return 0;
}

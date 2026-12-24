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

long long crewMetres(int n, int s, const vector<int>& faults, const vector<int>& u, const vector<int>& v,
                     const vector<int>& w) {
    Rooted t = rootTree(n, s, u, v, w);
    vector<long long> dist(n + 1, 0);
    for (int i = 1; i < n; i++) dist[t.order[i]] = dist[t.par[t.order[i]]] + t.up[t.order[i]];
    vector<char> holds(n + 1, 0);
    for (int f : faults) holds[f] = 1;
    long long total = 0, longest = 0;
    for (int i = n - 1; i > 0; i--) {
        int x = t.order[i];
        if (holds[x]) {
            holds[t.par[x]] = 1;
            total += 2LL * t.up[x];  // viz: need
        }
    }
    for (int x = 1; x <= n; x++) longest = std::max(longest, dist[x]);
    return total - longest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s, k;
    cin >> n >> s >> k;
    vector<int> faults(k), u(n - 1), v(n - 1), w(n - 1);
    for (int& f : faults) cin >> f;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    cout << crewMetres(n, s, faults, u, v, w) << '\n';
    return 0;
}

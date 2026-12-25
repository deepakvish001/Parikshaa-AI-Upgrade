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

long long tankerMetres(int n, int cap, const vector<int>& bal, const vector<int>& u, const vector<int>& v,
                       const vector<int>& w) {
    Rooted t = rootTree(n, 1, u, v, w);
    vector<long long> extra(n + 1, 0);
    for (int i = 1; i <= n; i++) extra[i] = bal[i - 1];
    long long total = 0;
    for (int i = n - 1; i > 0; i--) {
        int x = t.order[i];
        long long trips = (std::llabs(extra[x]) + cap - 1) / cap;
        total += trips * t.up[x];  // viz: road
        extra[t.par[x]] += extra[x];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, cap;
    cin >> n >> cap;
    vector<int> bal(n), u(n - 1), v(n - 1), w(n - 1);
    for (int& x : bal) cin >> x;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    cout << tankerMetres(n, cap, bal, u, v, w) << '\n';
    return 0;
}

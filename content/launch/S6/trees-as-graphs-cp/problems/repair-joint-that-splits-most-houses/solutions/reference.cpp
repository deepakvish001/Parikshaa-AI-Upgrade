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

pair<int, long long> worstJoint(int n, const vector<int>& home, const vector<int>& u, const vector<int>& v) {
    Rooted t = rootTree(n, 1, u, v, {});
    vector<long long> inside(n + 1, 0), kept(n + 1, 0);
    long long total = 0;
    for (int i = 1; i <= n; i++) inside[i] = home[i - 1], total += home[i - 1];
    int best = 0;
    long long most = -1;
    for (int i = n - 1; i >= 0; i--) {
        int x = t.order[i];
        long long left = total - home[x - 1], upper = total - inside[x];
        long long lost = (left * (left - 1) - upper * (upper - 1)) / 2 - kept[x];
        if (lost > most || (lost == most && x < best)) best = x, most = lost;
        inside[t.par[x]] += inside[x];
        kept[t.par[x]] += inside[x] * (inside[x] - 1) / 2;  // viz: up
    }
    return {best, most};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> home(n), u(n - 1), v(n - 1);
    for (int& x : home) cin >> x;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    auto [joint, pairs] = worstJoint(n, home, u, v);
    cout << joint << ' ' << pairs << '\n';
    return 0;
}

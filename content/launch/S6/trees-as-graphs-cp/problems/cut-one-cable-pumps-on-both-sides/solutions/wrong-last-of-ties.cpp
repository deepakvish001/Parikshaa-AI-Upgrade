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

pair<int, int> bestCut(int n, const vector<int>& load, const vector<int>& pump, const vector<int>& u,
                       const vector<int>& v) {
    Rooted t = rootTree(n, 1, u, v, {});
    vector<int> heavy(n + 1, 0), rooms(n + 1, 0);
    for (int i = 1; i <= n; i++) heavy[i] = load[i - 1], rooms[i] = pump[i - 1];
    for (int i = n - 1; i > 0; i--) {
        int x = t.order[i];
        heavy[t.par[x]] += heavy[x];  // viz: add
        rooms[t.par[x]] += rooms[x];
    }
    pair<int, int> best{-1, -1};
    for (int i = 0; i < n - 1; i++) {
        int low = t.par[v[i]] == u[i] ? v[i] : u[i];
        if (rooms[low] > 0 && rooms[low] < rooms[1]) {
            int d = abs(heavy[1] - 2 * heavy[low]);
            if (best.first == -1 || d <= best.second) best = {i + 1, d};
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> load(n), pump(n), u(n - 1), v(n - 1);
    for (int& x : load) cin >> x;
    for (int& x : pump) cin >> x;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    auto [cable, d] = bestCut(n, load, pump, u, v);
    if (cable == -1) cout << -1 << '\n';
    else cout << cable << ' ' << d << '\n';
    return 0;
}

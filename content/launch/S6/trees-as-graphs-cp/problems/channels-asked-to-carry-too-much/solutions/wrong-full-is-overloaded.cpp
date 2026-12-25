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

int overloaded(int n, const vector<int>& need, const vector<int>& u, const vector<int>& v, const vector<int>& cap) {
    Rooted t = rootTree(n, 1, u, v, cap);
    vector<long long> load(n + 1, 0);
    for (int i = 1; i <= n; i++) load[i] = need[i - 1];
    int bad = 0;
    for (int i = n - 1; i > 0; i--) {
        int x = t.order[i];
        if (load[x] >= t.up[x]) bad++;  // viz: check
        load[t.par[x]] += load[x];
    }
    return bad;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> need(n), u(n - 1), v(n - 1), cap(n - 1);
    for (int& x : need) cin >> x;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> cap[i];
    cout << overloaded(n, need, u, v, cap) << '\n';
    return 0;
}

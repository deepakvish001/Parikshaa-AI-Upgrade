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

vector<int> sharedTrench(int n, const vector<int>& u, const vector<int>& v, const vector<int>& w,
                         const vector<int>& s, const vector<int>& a, const vector<int>& b) {
    Rooted t = rootTree(n, 1, u, v, w);
    vector<int> depth(n + 1, 0), dist(n + 1, 0);
    for (int i = 1; i < n; i++) {
        int x = t.order[i];
        depth[x] = depth[t.par[x]] + 1;
        dist[x] = dist[t.par[x]] + t.up[x];
    }
    vector<vector<int>> jump(15, t.par);
    for (int k = 1; k < 15; k++)
        for (int x = 0; x <= n; x++) jump[k][x] = jump[k - 1][jump[k - 1][x]];
    auto meet = [&](int x, int y) {
        if (depth[x] < depth[y]) std::swap(x, y);
        for (int k = 0; k < 15; k++)
            if ((depth[x] - depth[y]) >> k & 1) x = jump[k][x];
        if (x == y) return x;
        for (int k = 14; k >= 0; k--)
            if (jump[k][x] != jump[k][y]) x = jump[k][x], y = jump[k][y];
        return t.par[x];
    };
    auto metres = [&](int x, int y) { return dist[x] + dist[y] - 2 * dist[meet(x, y)]; };
    vector<int> answer;
    for (size_t i = 0; i < s.size(); i++) {
        int total = metres(s[i], a[i]) + metres(s[i], b[i]);
        answer.push_back((total - metres(a[i], b[i])) / 2);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> u(n - 1), v(n - 1), w(n - 1), s(q), a(q), b(q);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    for (int i = 0; i < q; i++) cin >> s[i] >> a[i] >> b[i];
    for (int x : sharedTrench(n, u, v, w, s, a, b)) cout << x << '\n';
    return 0;
}

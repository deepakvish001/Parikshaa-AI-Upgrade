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

int longestTest(int n, const vector<int>& u, const vector<int>& v, const vector<int>& w, const vector<int>& old) {
    vector<int> code(w.size());
    for (size_t i = 0; i < w.size(); i++) code[i] = 2 * w[i] + old[i];
    Rooted t = rootTree(n, 1, u, v, code);
    vector<int> none(n + 1, 0), one(n + 1, 0);
    int best = 0;
    for (int i = n - 1; i > 0; i--) {
        int x = t.order[i], p = t.par[x];
        int length = t.up[x] / 2;
        int a = 0, b = none[x] + length;
        if (t.up[x] % 2 == 0) {
            a = b;
            b = one[x] + length;
        }
        best = std::max({best, one[p] + std::max(a, b), b, one[p]});  // viz: join
        none[p] = std::max(none[p], a);
        one[p] = std::max({one[p], a, b});
    }
    return std::max(best, one[1]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n - 1), v(n - 1), w(n - 1), old(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i] >> old[i];
    cout << longestTest(n, u, v, w, old) << '\n';
    return 0;
}

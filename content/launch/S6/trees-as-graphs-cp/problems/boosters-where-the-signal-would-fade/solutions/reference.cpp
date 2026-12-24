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

int boosters(int n, int reach, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    Rooted t = rootTree(n, 1, u, v, w);
    vector<int> longest(n + 1, 0), after(n + 1, 0);
    for (int i = 1; i < n; i++) {
        int x = t.order[i];
        longest[t.par[x]] = std::max(longest[t.par[x]], t.up[x]);
    }
    int total = 0;
    for (int x : t.order) {
        long long gone = x == 1 ? 0 : (long long)after[t.par[x]] + t.up[x];
        if (gone + longest[x] > reach) {
            total++;
            gone = 0;
        }
        after[x] = (int)gone;  // viz: joint
    }
    return total;
}

int main() {
    int n, reach;
    cin >> n >> reach;
    vector<int> u(n - 1), v(n - 1), w(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    cout << boosters(n, reach, u, v, w) << '\n';
    return 0;
}

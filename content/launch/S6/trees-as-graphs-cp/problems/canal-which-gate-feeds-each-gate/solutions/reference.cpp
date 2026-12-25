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

// Return the feeder of gate 1, 2, ..., n.
vector<int> feeders(int n, const vector<int>& u, const vector<int>& v) {
    Rooted t = rootTree(n, 1, u, v, {});
    vector<int> result(n, 0);
    for (size_t i = 1; i < t.order.size(); i++) {
        int gate = t.order[i];
        result[gate - 1] = t.par[gate];  // viz: feed
    }
    return result;
}

int main() {
    int n;
    cin >> n;
    vector<int> u(n - 1), v(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    for (int f : feeders(n, u, v)) cout << f << ' ';
    cout << '\n';
    return 0;
}

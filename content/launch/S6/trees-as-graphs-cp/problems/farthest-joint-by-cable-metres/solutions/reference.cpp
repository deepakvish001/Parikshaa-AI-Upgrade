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

pair<int, int> farthestJoint(int n, int s, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    Rooted t = rootTree(n, s, u, v, w);
    vector<int> dist(n + 1, 0);
    int best = s;
    for (int i = 1; i < n; i++) {
        int joint = t.order[i];
        dist[joint] = dist[t.par[joint]] + t.up[joint];  // viz: go
        if (dist[joint] > dist[best] || (dist[joint] == dist[best] && joint < best)) best = joint;
    }
    return {best, dist[best]};
}

int main() {
    int n, s;
    cin >> n >> s;
    vector<int> u(n - 1), v(n - 1), w(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    auto [joint, metres] = farthestJoint(n, s, u, v, w);
    cout << joint << ' ' << metres << '\n';
    return 0;
}

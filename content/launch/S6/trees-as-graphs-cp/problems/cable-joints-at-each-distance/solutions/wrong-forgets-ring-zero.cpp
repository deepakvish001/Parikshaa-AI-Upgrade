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

vector<int> ringSizes(int n, int s, const vector<int>& u, const vector<int>& v) {
    Rooted t = rootTree(n, s, u, v, {});
    vector<int> ring(n + 1, 0), counts{1};
    for (size_t i = 1; i < t.order.size(); i++) {
        int joint = t.order[i];
        ring[joint] = ring[t.par[joint]] + 1;
        if (ring[joint] == (int)counts.size()) counts.push_back(0);
        counts[ring[joint]]++;  // viz: put
    }
    counts.erase(counts.begin());
    return counts;
}

int main() {
    int n, s;
    cin >> n >> s;
    vector<int> u(n - 1), v(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    for (int c : ringSizes(n, s, u, v)) cout << c << ' ';
    cout << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& p, int x) {
    while (p[x] != x) x = p[x] = p[p[x]];
    return x;
}

// Sari i has border colours u[i], v[i] and fabric f[i]. Return the ring (1-based) or {}.
vector<int> borderRing(int n, const vector<int>& u, const vector<int>& v, const vector<int>& f) {
    int m = u.size();
    vector<vector<int>> byFabric(40001), ends(n + 1);
    for (int e = 0; e < m; e++) byFabric[f[e]].push_back(e);
    for (auto& bucket : byFabric)
        for (int e : bucket) {
            ends[u[e]].push_back(2 * e);
            ends[v[e]].push_back(2 * e + 1);
        }
    vector<int> parent(m), mate(2 * m);
    for (int e = 0; e < m; e++) parent[e] = e;
    for (auto& row : ends) {
        if (row.size() % 2) return {};
        int half = row.size() / 2;
        for (int k = 0; k < half; k++) {
            int a = row[k], b = row[k + half];
            if (f[a >> 1] == f[b >> 1]) return {};
            mate[a] = b;
            mate[b] = a;
            parent[root(parent, a >> 1)] = root(parent, b >> 1);  // viz: pair
        }
    }
    for (auto& row : ends) {
        if (row.empty()) continue;
        int a = row[0];
        for (int c : row) {
            if (root(parent, a >> 1) == root(parent, c >> 1)) continue;
            int b = mate[a], d = mate[c];
            int x = d, y = c;
            if (f[a >> 1] != f[c >> 1] && f[b >> 1] != f[d >> 1]) x = c, y = d;
            mate[a] = x;
            mate[x] = a;
            mate[b] = y;
            mate[y] = b;
            parent[root(parent, a >> 1)] = root(parent, c >> 1);  // viz: join
        }
    }
    for (int e = 0; e < m; e++)
        if (root(parent, e) != root(parent, 0)) return {};
    vector<int> order;
    int end = 0;
    for (int i = 0; i < m; i++) {
        order.push_back((end >> 1) + 1);
        end = mate[end ^ 1];
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), f(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> f[i];
    vector<int> order = borderRing(n, u, v, f);
    if (order.empty()) cout << -1;
    for (int x : order) cout << x << ' ';
    cout << '\n';
    return 0;
}

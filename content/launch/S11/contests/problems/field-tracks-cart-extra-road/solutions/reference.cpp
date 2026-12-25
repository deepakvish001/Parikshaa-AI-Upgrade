#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int v) {
    while (parent[v] != v) {
        parent[v] = parent[parent[v]];
        v = parent[v];
    }
    return v;
}

// Kilns are 1..n, x[0] belongs to kiln 1. Track j joins a[j] and b[j].
long long extraRoad(int n, int m, int s, const vector<int>& x, const vector<int>& a, const vector<int>& b) {
    vector<int> parent(n + 1), degree(n + 1, 0);
    for (int v = 0; v <= n; v++) parent[v] = v;
    for (int j = 0; j < m; j++) {
        degree[a[j]]++;
        degree[b[j]]++;
        parent[root(parent, a[j])] = root(parent, b[j]);
    }
    vector<int> need;
    for (int v = 1; v <= n; v++)
        if (degree[v] > 0 || v == s) need.push_back(v);
    long long total = 0;
    int odd = 0;
    vector<array<int, 3>> spare;
    for (size_t i = 0; i + 1 < need.size(); i++) {
        int u = need[i], v = need[i + 1];
        odd += degree[u] % 2;
        int gap = x[v - 1] - x[u - 1];
        if (odd % 2) {
            total += gap;  // viz: once
            parent[root(parent, u)] = root(parent, v);
        } else {
            spare.push_back({gap, u, v});  // viz: later
        }
    }
    sort(spare.begin(), spare.end());
    for (const auto& [gap, u, v] : spare) {
        if (root(parent, u) != root(parent, v)) {
            parent[root(parent, u)] = root(parent, v);
            total += 2LL * gap;  // viz: twice
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    cin >> n >> m >> s;
    vector<int> x(n), a(m), b(m);
    for (int& v : x) cin >> v;
    for (int j = 0; j < m; j++) cin >> a[j] >> b[j];
    cout << extraRoad(n, m, s, x, a, b) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Ponds are 1..n. Return {smallest, largest} for pond 1, or {-1, -1} when there is no way.
pair<long long, long long> pondRange(int n, const vector<long long>& a, const vector<long long>& low, const vector<long long>& high, const vector<pair<int, int>>& edges) {
    vector<vector<int>> near(n + 1);
    for (auto& [u, v] : edges) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (int k = 0; k < (int)order.size(); k++) {
        int u = order[k];
        for (int v : near[u]) {
            if (v != parent[u]) {
                parent[v] = u;
                order.push_back(v);
            }
        }
    }
    vector<int> inLeast(n + 1, 0), inMost(n + 1, 0), outLeast(n + 1, 0), outMost(n + 1, 0);
    for (int k = n - 1; k >= 0; k--) {
        int v = order[k];
        if (outLeast[v] > a[v] || inLeast[v] > high[v]) return {-1, -1};  // viz: pond
        long long out = std::min(a[v], (long long)outMost[v]);
        if (v == 1) {
            long long smallest = std::max(low[v], a[v] + inLeast[v] - out);
            long long largest = std::min(high[v], a[v] + inMost[v] - outLeast[v]);
            if (smallest > largest) return {-1, -1};
            return {smallest, largest};
        }
        long long least = a[v] + inLeast[v] - out - high[v];
        long long most = a[v] - outLeast[v] + std::min(0LL, (long long)inMost[v] - low[v]);
        int p = parent[v];
        inLeast[p] += std::max(0LL, least);
        inMost[p] += std::max(0LL, most);
        outLeast[p] += std::max(0LL, -most);
        outMost[p] += std::max(0LL, -least);
    }
    return {-1, -1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n + 1), low(n + 1), high(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i] >> low[i] >> high[i];
    vector<pair<int, int>> edges(n - 1);
    for (auto& [u, v] : edges) cin >> u >> v;
    auto [smallest, largest] = pondRange(n, a, low, high, edges);
    if (smallest < 0) cout << -1 << '\n';
    else cout << smallest << ' ' << largest << '\n';
    return 0;
}

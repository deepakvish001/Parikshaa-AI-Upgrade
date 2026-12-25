#include <bits/stdc++.h>
using namespace std;

long long dieselSum(int n, const vector<array<int, 3>>& channels) {
    const long long MOD = 1000000007;
    vector<vector<pair<int, int>>> out(n + 1);
    for (auto& e : channels) out[e[0]].push_back({e[1], e[2]});
    vector<long long> routes(n + 1, 0), lengths(n + 1, 0), squares(n + 1, 0);
    routes[1] = 1;
    for (int u = 1; u < n; u++) {
        long long c = routes[u], s = lengths[u], q = squares[u];
        for (auto& [v, w] : out[u]) {
            routes[v] = (routes[v] + c) % MOD;
            lengths[v] = (lengths[v] + s + w * c) % MOD;
            squares[v] = (squares[v] + q + 2LL * w * s + (1LL * w * w % MOD) * c) % MOD;  // viz: ch
        }
    }
    return squares[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> channels(m);
    for (auto& e : channels) cin >> e[0] >> e[1] >> e[2];
    cout << dieselSum(n, channels) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

vector<long long> smallestTanks(int n, const vector<array<int, 3>>& legs, const vector<pair<int, int>>& queries) {
    const long long INF = 1000000000000LL;
    vector<vector<long long>> d(n, vector<long long>(n, INF));
    for (int i = 0; i < n; i++) d[i][i] = 0;
    for (const auto& [u, v, w] : legs) d[u - 1][v - 1] = min<long long>(d[u - 1][v - 1], w);
    for (int k = 0; k < n; k++) {
        const int middle = k;  // viz: middle
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) d[i][j] = min(d[i][j], max(d[i][middle], d[middle][j]));
    }
    vector<long long> found;
    for (const auto& [a, b] : queries) {
        long long best = a == b ? 0 : INF;
        for (const auto& [u, v, w] : legs)
            if (u == a) best = min(best, d[v - 1][b - 1]);
        found.push_back(best < INF ? best : -1);  // viz: trip
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> legs(m);
    for (auto& l : legs) cin >> l[0] >> l[1] >> l[2];
    vector<pair<int, int>> queries(q);
    for (auto& [a, b] : queries) cin >> a >> b;
    for (long long x : smallestTanks(n, legs, queries)) cout << x << '\n';
    return 0;
}

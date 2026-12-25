#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> cheapestRopes(int n, long long p, const vector<vector<long long>>& cost) {
    int size = 1 << n;
    vector<long long> best(size, LLONG_MAX), ways(size, 0);
    best[0] = 0;
    ways[0] = 1;
    for (int mask = 0; mask < size - 1; mask++) {
        if (ways[mask] == 0) continue;
        int row = __builtin_popcount(mask);  // viz: take
        for (int j = 0; j < n; j++) {
            if ((mask >> j & 1) || cost[row][j] < 0) continue;
            long long total = best[mask] + cost[row][j] + p * __builtin_popcount(mask >> (j + 1));
            int to = mask | (1 << j);
            if (total < best[to]) {
                best[to] = total;
                ways[to] = ways[mask];
            } else if (total == best[to]) {
                ways[to] = max(ways[to], ways[mask]);
            }
        }
    }
    if (ways[size - 1] == 0) return {-1, 0};
    return {best[size - 1], ways[size - 1]};
}

int main() {
    int n;
    long long p;
    cin >> n >> p;
    vector<vector<long long>> cost(n, vector<long long>(n));
    for (auto& row : cost)
        for (auto& x : row) cin >> x;
    auto [total, plans] = cheapestRopes(n, p, cost);
    cout << total << ' ' << plans << '\n';
    return 0;
}

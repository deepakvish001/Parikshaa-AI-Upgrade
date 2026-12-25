#include <bits/stdc++.h>
using namespace std;

int calmestTable(int n, const vector<vector<int>>& q) {
    const int INF = 2000000000;
    vector<vector<int>> dp(1 << n, vector<int>(n, INF));
    dp[1][0] = 0;
    for (int mask = 1; mask < (1 << n); mask += 2) {
        for (int last = 0; last < n; last++) {
            int here = dp[mask][last];
            if (here == INF) continue;
            const vector<int>& row = q[last];  // viz: seat
            for (int j = 0; j < n; j++) {
                if (mask >> j & 1) continue;
                int& slot = dp[mask | 1 << j][j];
                slot = min(slot, max(here, row[j]));
            }
        }
    }
    int best = INF;
    for (int last = 1; last < n; last++) best = min(best, max(dp.back()[last], q[last][0]));
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> q(n, vector<int>(n));
    for (auto& row : q)
        for (int& x : row) cin >> x;
    cout << calmestTable(n, q) << '\n';
    return 0;
}

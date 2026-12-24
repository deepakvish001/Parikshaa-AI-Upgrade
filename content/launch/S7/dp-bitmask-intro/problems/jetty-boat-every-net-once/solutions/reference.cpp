#include <bits/stdc++.h>
using namespace std;

int shortestTrip(int n, const vector<vector<int>>& t) {
    const int INF = 1000000000;
    vector<vector<int>> dp(1 << n, vector<int>(n, INF));
    for (int i = 0; i < n; i++) dp[1 << i][i] = t[0][i + 1];
    for (int mask = 1; mask < (1 << n); mask++) {
        for (int last = 0; last < n; last++) {
            int here = dp[mask][last];
            if (here == INF) continue;
            const vector<int>& row = t[last + 1];  // viz: stand
            for (int j = 0; j < n; j++) {
                if (mask >> j & 1) continue;
                int& slot = dp[mask | 1 << j][j];
                slot = min(slot, here + row[j + 1]);
            }
        }
    }
    return *min_element(dp.back().begin(), dp.back().end());
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> t(n + 1, vector<int>(n + 1));
    for (auto& row : t)
        for (int& x : row) cin >> x;
    cout << shortestTrip(n, t) << '\n';
    return 0;
}

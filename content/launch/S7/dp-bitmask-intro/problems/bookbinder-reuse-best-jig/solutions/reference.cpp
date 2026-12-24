#include <bits/stdc++.h>
using namespace std;

int fastestBinding(int n, const vector<int>& take, const vector<vector<int>>& save) {
    const int INF = 1000000000;
    vector<int> dp(1 << n, INF);
    dp[0] = 0;
    for (int mask = 0; mask + 1 < (1 << n); mask++) {
        for (int i = 0; i < n; i++) {
            if (mask >> i & 1) continue;
            int best = 0;
            for (int j = 0; j < n; j++)
                if (mask >> j & 1) best = max(best, save[j][i]);
            int total = dp[mask] + take[i] - best;  // viz: bind
            dp[mask | 1 << i] = min(dp[mask | 1 << i], total);
        }
    }
    return dp.back();
}

int main() {
    int n;
    cin >> n;
    vector<int> take(n);
    for (int& x : take) cin >> x;
    vector<vector<int>> save(n, vector<int>(n));
    for (auto& row : save)
        for (int& x : row) cin >> x;
    cout << fastestBinding(n, take, save) << '\n';
    return 0;
}

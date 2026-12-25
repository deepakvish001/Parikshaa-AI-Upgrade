#include <bits/stdc++.h>
using namespace std;

// Return the smallest total cost to get one sack, or -1.
long long leastCost(int k, const vector<int>& sacks) {
    int n = sacks.size();
    if ((n - 1) % (k - 1) != 0) return -1;
    vector<long long> upto(n + 1, 0);
    for (int i = 0; i < n; i++) upto[i + 1] = upto[i] + sacks[i];
    vector<vector<int>> dp(n, vector<int>(n, 0));
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i + len <= n; i++) {
            int j = i + len - 1;
            int best = INT_MAX;
            for (int m = i; m < j; m += k - 1) {
                int cost = dp[i][m] + dp[m + 1][j];
                if (cost < best) best = cost;
            }
            if ((len - 1) % (k - 1) == 0) best += upto[j + 1] - upto[i];
            dp[i][j] = best;  // viz: keep
        }
    }
    return dp[0][n - 1];
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> sacks(n);
    for (int& x : sacks) cin >> x;
    cout << leastCost(k, sacks) << '\n';
    return 0;
}

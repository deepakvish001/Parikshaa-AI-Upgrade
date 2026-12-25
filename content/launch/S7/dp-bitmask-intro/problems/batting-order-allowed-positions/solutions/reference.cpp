#include <bits/stdc++.h>
using namespace std;

int countOrders(int n, const vector<string>& can) {
    const int MOD = 1000000007;
    vector<int> dp(1 << n, 0);
    dp[0] = 1;
    for (int mask = 0; mask + 1 < (1 << n); mask++) {
        if (!dp[mask]) continue;
        int slot = __builtin_popcount(mask);
        for (int p = 0; p < n; p++) {
            if ((mask >> p & 1) || can[p][slot] != '1') continue;
            dp[mask | 1 << p] = (dp[mask | 1 << p] + dp[mask]) % MOD;  // viz: place
        }
    }
    return dp.back();
}

int main() {
    int n;
    cin >> n;
    vector<string> can(n);
    for (auto& row : can) cin >> row;
    cout << countOrders(n, can) << '\n';
    return 0;
}

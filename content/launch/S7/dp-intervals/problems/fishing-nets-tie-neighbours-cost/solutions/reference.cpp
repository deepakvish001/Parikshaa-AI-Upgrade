#include <bits/stdc++.h>
using namespace std;

int netCost(const vector<int>& w) {
    int n = w.size();
    vector<int> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + w[i];
    vector<vector<int>> dp(n, vector<int>(n, 0));
    for (int length = 2; length <= n; length++) {
        for (int i = 0; i + length <= n; i++) {
            int j = i + length - 1;
            int split = INT_MAX;
            for (int k = i; k < j; k++) split = std::min(split, dp[i][k] + dp[k + 1][j]);
            dp[i][j] = split + total[j + 1] - total[i];  // viz: block
        }
    }
    return dp[0][n - 1];
}

int main() {
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << netCost(w) << '\n';
    return 0;
}

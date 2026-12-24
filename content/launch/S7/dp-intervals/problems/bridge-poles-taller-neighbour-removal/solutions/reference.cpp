#include <bits/stdc++.h>
using namespace std;

int removalCost(const vector<int>& h) {
    int n = h.size();
    vector<vector<int>> dp(n, vector<int>(n, 0));
    for (int gap = 2; gap < n; gap++) {
        for (int i = 0; i + gap < n; i++) {
            int j = i + gap;
            int wall = std::max(h[i], h[j]);
            int low = INT_MAX;
            for (int k = i + 1; k < j; k++) low = std::min(low, dp[i][k] + dp[k][j] + h[k] * wall);
            dp[i][j] = low;  // viz: span
        }
    }
    return dp[0][n - 1];
}

int main() {
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << removalCost(h) << '\n';
    return 0;
}

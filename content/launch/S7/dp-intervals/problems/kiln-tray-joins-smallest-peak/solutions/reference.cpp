#include <bits/stdc++.h>
using namespace std;

int lowestHeat(const vector<int>& p) {
    int m = p.size();
    vector<vector<int>> dp(m, vector<int>(m, 0));
    for (int gap = 2; gap < m; gap++) {
        for (int i = 0; i + gap < m; i++) {
            int j = i + gap;
            int low = INT_MAX;
            for (int k = i + 1; k < j; k++) {
                int value = std::max({dp[i][k], dp[k][j], p[i] * p[k] * p[j]});
                low = std::min(low, value);
            }
            dp[i][j] = low;  // viz: span
        }
    }
    return dp[0][m - 1];
}

int main() {
    int n;
    cin >> n;
    vector<int> p(n + 1);
    for (int& x : p) cin >> x;
    cout << lowestHeat(p) << '\n';
    return 0;
}

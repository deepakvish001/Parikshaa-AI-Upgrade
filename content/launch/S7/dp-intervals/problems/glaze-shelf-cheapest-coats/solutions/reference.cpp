#include <bits/stdc++.h>
using namespace std;

int glazeCost(const string& s, const vector<int>& w) {
    int n = s.size();
    // dp[i][j]: cost of pots i .. j-1
    vector<vector<int>> dp(n + 1, vector<int>(n + 1, 0));
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i; j < n; j++) {
            int low = dp[i][j] + w[s[j] - 'a'];
            for (int k = i; k < j; k++)
                if (s[k] == s[j]) low = std::min(low, dp[i][k + 1] + dp[k + 1][j]);
            dp[i][j + 1] = low;  // viz: pot
        }
    }
    return dp[0][n];
}

int main() {
    string s;
    cin >> s;
    vector<int> w(5);
    for (int& x : w) cin >> x;
    cout << glazeCost(s, w) << '\n';
    return 0;
}

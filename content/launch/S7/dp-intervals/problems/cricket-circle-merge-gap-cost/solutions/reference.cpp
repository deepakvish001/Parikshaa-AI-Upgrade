#include <bits/stdc++.h>
using namespace std;

int leastEffort(const vector<int>& a) {
    int n = a.size(), m = 2 * n - 1;
    vector<int> pre(m + 1, 0);
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
    vector<vector<int>> dp(m, vector<int>(m, 0));
    for (int length = 2; length <= n; length++) {
        for (int i = 0; i + length <= m; i++) {
            int j = i + length - 1;
            int low = INT_MAX;
            for (int k = i; k < j; k++) {
                int value = dp[i][k] + dp[k + 1][j] + abs(2 * pre[k + 1] - pre[i] - pre[j + 1]);
                low = std::min(low, value);
            }
            dp[i][j] = low;  // viz: span
        }
    }
    int answer = INT_MAX;
    for (int i = 0; i < n; i++) answer = std::min(answer, dp[i][i + n - 1]);
    return answer;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << leastEffort(a) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: a table dp[j] = least cost with j students at A, updated for every student.
// That is 2n * (n + 1) steps, about 2 * 10^10 for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int m = 2 * n;
    vector<long long> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    const long long INF = LLONG_MAX / 4;
    vector<long long> dp(n + 1, INF);
    dp[0] = 0;
    for (int i = 0; i < m; i++) {
        // go from high j to low j so dp[j] is still the old value when dp[j + 1] reads it
        for (int j = min(i + 1, n); j >= 0; j--) {
            long long best = INF;
            if (i - j + 1 <= n && dp[j] < INF) best = dp[j] + b[i];   // student i sits at B
            if (j > 0 && dp[j - 1] < INF) best = min(best, dp[j - 1] + a[i]);   // student i sits at A
            dp[j] = best;
        }
    }
    cout << dp[n] << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// p[i] is the pages of chapter i. Return the splits with non-decreasing volume sizes mod 1000000007.
int countSplits(const vector<int>& p) {
    const long long mod = 1000000007;
    int n = p.size();
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + p[i];
    vector<vector<int>> dp(n, vector<int>(n + 1, 0));
    for (int i = 1; i <= n; i++) dp[0][i] = 1;
    for (int j = 1; j < n; j++) {
        int start = j;
        long long run = 0;
        for (int i = j + 1; i <= n; i++) {
            long long limit = 2 * total[j] - total[i];
            while (start > 0 && total[start - 1] >= limit) {
                start--;
                run = (run + dp[start][j]) % mod;
            }
            dp[j][i] = (int)run;  // viz: cell
        }
    }
    long long answer = 0;
    for (int j = 0; j < n; j++) answer = (answer + dp[j][n]) % mod;
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int& v : p) cin >> v;
    cout << countSplits(p) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Pole i stands at x[i] (increasing) and earns v[i]. Return the best total of a route from pole 0.
long long bestRoute(int n, const vector<int>& x, const vector<int>& v) {
    const long long NONE = -1000000000000000000LL;
    vector<vector<long long>> dp(n, vector<long long>(n, NONE));
    vector<int> q(n);
    long long answer = v[0];
    for (int k = 1; k < n; k++) {
        dp[0][k] = (long long)v[0] + v[k];
        answer = max(answer, dp[0][k]);
    }
    for (int i = 1; i < n; i++) {
        int head = 0, tail = 0, j = i - 1;
        for (int k = i + 1; k < n; k++) {
            int d = x[k] - x[i];
            while (j >= 0 && x[i] - x[j] <= d) {
                while (tail > head && dp[q[tail - 1]][i] <= dp[j][i]) tail--;
                q[tail++] = j--;
            }
            while (tail > head && 2LL * (x[i] - x[q[head]]) < d) head++;
            if (tail > head && dp[q[head]][i] > NONE) {
                dp[i][k] = dp[q[head]][i] + v[k];  // viz: span
                answer = max(answer, dp[i][k]);
            }
        }
    }
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), v(n);
    for (int& a : x) cin >> a;
    for (int& a : v) cin >> a;
    cout << bestRoute(n, x, v) << '\n';
    return 0;
}

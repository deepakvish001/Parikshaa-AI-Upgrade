#include <bits/stdc++.h>
using namespace std;

// Wrong: counts only the squares with a total strictly below S; a square that costs exactly S
// is within the budget and must be counted too.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    long long S;
    cin >> n >> m >> k >> S;
    vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
    for (int i = 1; i <= n; i++) {
        long long run = 0;
        for (int j = 1; j <= m; j++) {
            long long x;
            cin >> x;
            run += x;
            P[i][j] = P[i - 1][j] + run;
        }
    }
    long long count = 0;
    for (int r = 1; r <= n - k + 1; r++)
        for (int c = 1; c <= m - k + 1; c++) {
            int r2 = r + k - 1, c2 = c + k - 1;
            long long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
            if (total < S) count++;
        }
    cout << count << '\n';
    return 0;
}

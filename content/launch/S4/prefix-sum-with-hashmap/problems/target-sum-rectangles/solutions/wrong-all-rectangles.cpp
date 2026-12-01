#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: builds a 2D prefix table, then checks every rectangle with 4 lookups.
// That is about n^2 * m^2 / 4 rectangles: almost 6 * 10^9 for 30 rows and 5000 columns.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) {
            long long v;
            cin >> v;
            P[i][j] = v + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
        }
    long long ans = 0;
    for (int r1 = 1; r1 <= n; r1++)
        for (int r2 = r1; r2 <= n; r2++)
            for (int c1 = 1; c1 <= m; c1++)
                for (int c2 = c1; c2 <= m; c2++) {
                    long long s = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
                    if (s == k) ans++;
                }
    cout << ans << "\n";
    return 0;
}

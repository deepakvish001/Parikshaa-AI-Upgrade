#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    long long S;
    cin >> n >> m >> k >> S;
    // P[i][j] = the rent of rows 1..i and columns 1..j. Row 0 and column 0 stay 0.
    vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
    for (int i = 1; i <= n; i++) {
        long long run = 0;   // the rent of row i, columns 1..j
        for (int j = 1; j <= m; j++) {
            long long x;
            cin >> x;
            run += x;
            P[i][j] = P[i - 1][j] + run;   // viz: row
        }
    }
    // The square with top-left (r, c) ends at (r + k - 1, c + k - 1); the last top-left
    // row is n - k + 1 and the last column m - k + 1.
    long long count = 0;
    for (int r = 1; r <= n - k + 1; r++) {
        for (int c = 1; c <= m - k + 1; c++) {
            int r2 = r + k - 1, c2 = c + k - 1;
            long long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
            count += (total <= S) ? 1 : 0;   // viz: square
        }
    }
    cout << count << '\n';
    return 0;
}

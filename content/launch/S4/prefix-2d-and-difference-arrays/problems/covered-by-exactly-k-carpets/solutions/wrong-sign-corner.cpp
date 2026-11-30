#include <bits/stdc++.h>
using namespace std;

// Bug: the 4th corner gets the wrong sign, D[r2 + 1][c2 + 1] -= 1. The cells below and to the
// right of a sheet then get -2 instead of 0, so the counts are wrong whenever a sheet stops
// before the last row and the last column.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, t;
    cin >> n >> m >> k >> t;
    vector<vector<int>> D(n + 2, vector<int>(m + 2, 0));
    for (int s = 0; s < k; s++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        D[r1][c1] += 1;
        D[r1][c2 + 1] -= 1;
        D[r2 + 1][c1] -= 1;
        D[r2 + 1][c2 + 1] -= 1;
    }
    long long exact = 0, covered = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
            if (D[i][j] == t) exact++;
            if (D[i][j] > 0) covered++;
        }
    }
    cout << exact << ' ' << covered << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, t;
    cin >> n >> m >> k >> t;
    // D has 1 spare row and column on each side (indexes 0..n + 1 and 0..m + 1),
    // so D[r2 + 1][c2 + 1] exists even when a sheet reaches the last row or column.
    vector<vector<int>> D(n + 2, vector<int>(m + 2, 0));
    for (int s = 0; s < k; s++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        D[r1][c1] += 1;
        D[r1][c2 + 1] -= 1;
        D[r2 + 1][c1] -= 1;
        D[r2 + 1][c2 + 1] += 1;   // viz: sheet
    }
    long long exact = 0;     // cells under exactly t sheets
    long long covered = 0;   // cells under at least 1 sheet
    for (int i = 1; i <= n; i++) {
        // 2D prefix sum of row i; after it, D[i][j] is the number of sheets on cell (i, j).
        int rowExact = 0, rowCovered = 0;
        for (int j = 1; j <= m; j++) {
            D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
            if (D[i][j] == t) rowExact++;
            if (D[i][j] > 0) rowCovered++;
        }
        exact += rowExact;
        covered += rowCovered;   // viz: row
    }
    cout << exact << ' ' << covered << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    // D has 1 spare row and column on each side (indexes 0..n + 1 and 0..m + 1),
    // so D[r2 + 1][c2 + 1] exists even when a carpet reaches the last row or column.
    // The thickest tile is at most 10^5 * 1000 = 10^8, so int is enough.
    vector<vector<int>> D(n + 2, vector<int>(m + 2, 0));
    for (int t = 0; t < k; t++) {
        int r1, c1, r2, c2, v;
        cin >> r1 >> c1 >> r2 >> c2 >> v;
        D[r1][c1] += v;
        D[r1][c2 + 1] -= v;
        D[r2 + 1][c1] -= v;
        D[r2 + 1][c2 + 1] += v;   // viz: carpet
    }
    // 2D prefix sum of D, row by row: after row i, D[i][j] is the thickness on tile (i, j).
    string out;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
        }
        for (int j = 1; j <= m; j++) {
            if (j > 1) out += ' ';
            out += to_string(D[i][j]);
        }
        out += '\n';   // viz: row
    }
    cout << out;
    return 0;
}

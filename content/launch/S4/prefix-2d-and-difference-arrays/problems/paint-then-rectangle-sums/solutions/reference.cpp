#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, q;
    cin >> n >> m >> k >> q;
    // D: the 2D difference grid. It has 1 spare row and column (indexes 0..n + 1 and 0..m + 1),
    // so D[r2 + 1][c2 + 1] exists even when a throw reaches the last row or column.
    vector<vector<long long>> D(n + 2, vector<long long>(m + 2, 0));
    for (int t = 0; t < k; t++) {
        int r1, c1, r2, c2;
        long long v;
        cin >> r1 >> c1 >> r2 >> c2 >> v;
        D[r1][c1] += v;
        D[r1][c2 + 1] -= v;
        D[r2 + 1][c1] -= v;
        D[r2 + 1][c2 + 1] += v;   // viz: paint
    }
    // g[i][j]: the paint on tile (i, j), the 2D prefix sum of D.
    // P[i][j]: the paint on all tiles of rows 1..i and columns 1..j, the 2D prefix sum of g.
    // Row 0 and column 0 of both are 0.
    vector<vector<long long>> g(n + 1, vector<long long>(m + 1, 0)), P(n + 1, vector<long long>(m + 1, 0));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1];
        for (int j = 1; j <= m; j++) P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];   // viz: row
    }
    string out;
    for (int t = 0; t < q; t++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        long long ans = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
        out += to_string(ans);   // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}

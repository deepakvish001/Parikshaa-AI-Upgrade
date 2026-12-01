#include <bits/stdc++.h>
using namespace std;

// The first and the last row count whole; every middle row counts only its two end cells.
// When n == 1 the first row is also the last, and when m == 1 the two ends are one cell.
long long borderSum(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    long long total = 0;
    for (int r = 0; r < n; r++) {
        if (r == 0 || r == n - 1) {
            for (int c = 0; c < m; c++) {
                total += g[r][c];  // viz: full
            }
        } else {
            total += g[r][0];  // viz: left
            if (m > 1) {
                total += g[r][m - 1];  // viz: right
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    cout << borderSum(g) << '\n';
    return 0;
}

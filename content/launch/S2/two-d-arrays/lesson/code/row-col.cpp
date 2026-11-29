#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    // Row sums: fix r, walk c.
    for (int r = 0; r < n; r++) {
        long long s = 0;
        for (int c = 0; c < m; c++) s += g[r][c];
        cout << "row " << r << ": " << s << '\n';
    }
    // Column sums: fix c, walk r.
    for (int c = 0; c < m; c++) {
        long long s = 0;
        for (int r = 0; r < n; r++) s += g[r][c];
        cout << "col " << c << ": " << s << '\n';
    }
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;                                   // n rows, m columns
    vector<vector<int>> g(n, vector<int>(m));        // g[r][c]: row r, column c
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    // Print it back, then print the cell in the last row and the first column.
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) cout << (c ? " " : "") << g[r][c];
        cout << '\n';
    }
    cout << "g[" << n - 1 << "][0] = " << g[n - 1][0] << '\n';
    return 0;
}

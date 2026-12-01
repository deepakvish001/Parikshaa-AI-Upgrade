#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> g(n, vector<long long>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> g[i][j];
    // row[i] = total of row i, col[j] = total of column j. Up to 2 * 10^14 in size: long long.
    vector<long long> row(n, 0), col(m, 0);
    for (int i = 0; i < n; i++) {
        long long total = 0;
        for (int j = 0; j < m; j++) total += g[i][j];
        row[i] = total;  // viz: row
    }
    for (int j = 0; j < m; j++) {
        long long total = 0;
        for (int i = 0; i < n; i++) total += g[i][j];
        col[j] = total;  // viz: col
    }
    // Every cell (i, j) is a pair of 1 row total and 1 column total: compare them.
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            if (row[i] == col[j]) {
                count++;  // viz: match
            }
    cout << count << "\n";
    return 0;
}

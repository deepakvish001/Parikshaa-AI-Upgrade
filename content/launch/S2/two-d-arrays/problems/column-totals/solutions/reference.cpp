#include <bits/stdc++.h>
using namespace std;

// totals[c] is the total of column c: fix the column, walk down the rows.
vector<int> columnTotals(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<int> totals(m, 0);
    for (int c = 0; c < m; c++) {
        for (int r = 0; r < n; r++) {
            totals[c] += g[r][c];  // viz: add
        }
    }
    return totals;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<int> totals = columnTotals(g);
    string out;
    for (int c = 0; c < m; c++) {
        if (c > 0) out += ' ';
        out += to_string(totals[c]);
    }
    out += '\n';
    cout << out;
    return 0;
}

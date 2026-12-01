#include <bits/stdc++.h>
using namespace std;

// The new grid has m rows and n columns. New row i is old column i, read from the bottom up,
// so new cell (i, j) comes from old cell (n - 1 - j, i).
vector<vector<int>> rotateClockwise(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> res(m, vector<int>(n));
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            res[i][j] = g[n - 1 - j][i];  // viz: place
        }
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<vector<int>> res = rotateClockwise(g);
    string out;
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (j > 0) out += ' ';
            out += to_string(res[i][j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

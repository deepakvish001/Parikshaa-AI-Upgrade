#include <bits/stdc++.h>
using namespace std;

// Wrong: only transposes (rows become columns) and never reverses the new rows,
// so each new row is old column i read from the TOP down instead of from the bottom up.
vector<vector<int>> rotateClockwise(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> res(m, vector<int>(n));
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) res[i][j] = g[j][i];
    return res;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<vector<int>> res = rotateClockwise(g);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (j > 0) cout << ' ';
            cout << res[i][j];
        }
        cout << '\n';
    }
    return 0;
}

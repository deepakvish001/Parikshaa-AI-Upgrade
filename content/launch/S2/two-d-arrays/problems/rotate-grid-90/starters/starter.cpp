#include <bits/stdc++.h>
using namespace std;

// g has n rows and m columns. Return a NEW grid with m rows and n columns:
// g turned 90 degrees to the right (clockwise).
vector<vector<int>> rotateClockwise(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> res(m, vector<int>(n));
    // TODO: your code here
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

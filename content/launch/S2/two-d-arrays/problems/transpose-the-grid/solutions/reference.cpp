#include <bits/stdc++.h>
using namespace std;

// t has m rows and n columns. The cell in row r, column c of g goes to row c, column r of t.
vector<vector<int>> transpose(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> t(m, vector<int>(n));
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            t[c][r] = g[r][c];  // viz: copy
        }
    }
    return t;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<vector<int>> t = transpose(g);
    string out;
    for (const vector<int>& row : t) {
        for (size_t k = 0; k < row.size(); k++) {
            if (k > 0) out += ' ';
            out += to_string(row[k]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

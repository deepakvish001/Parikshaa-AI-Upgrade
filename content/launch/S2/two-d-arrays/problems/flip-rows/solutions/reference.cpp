#include <bits/stdc++.h>
using namespace std;

// Return a new grid with the rows of g in the opposite order: the last row first.
vector<vector<int>> flipUpsideDown(const vector<vector<int>>& g) {
    int n = g.size();
    vector<vector<int>> f;
    for (int r = n - 1; r >= 0; r--) {
        f.push_back(g[r]);  // viz: takerow
    }
    return f;
}

// Return a new grid where every row of g is read from right to left.
vector<vector<int>> mirrorLeftRight(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> mir(n, vector<int>(m));
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            mir[r][c] = g[r][m - 1 - c];  // viz: mirror
        }
    }
    return mir;
}

void printGrid(const vector<vector<int>>& a, string& out) {
    for (const vector<int>& row : a) {
        for (int c = 0; c < (int)row.size(); c++) {
            if (c > 0) out += ' ';
            out += to_string(row[c]);
        }
        out += '\n';
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    string out;
    printGrid(flipUpsideDown(g), out);
    printGrid(mirrorLeftRight(g), out);
    cout << out;
    return 0;
}

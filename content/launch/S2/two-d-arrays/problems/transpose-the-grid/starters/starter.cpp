#include <bits/stdc++.h>
using namespace std;

// Return a new grid with m rows and n columns: row c of the answer is column c of g.
vector<vector<int>> transpose(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> t(m, vector<int>(n, 0));
    // TODO: your code here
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

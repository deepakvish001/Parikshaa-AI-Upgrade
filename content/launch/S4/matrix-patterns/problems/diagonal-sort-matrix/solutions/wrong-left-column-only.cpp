#include <bits/stdc++.h>
using namespace std;

// Bug: starts a slant only from each cell of the left column, (i, 0). The slants that start in
// the top row at (0, j) with j >= 1 are never sorted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> g[i][j];
    vector<int> vals;
    for (int si = 0; si < n; si++) {
        int k = min(n - si, m);
        vals.assign(k, 0);
        for (int t = 0; t < k; t++) vals[t] = g[si + t][t];
        sort(vals.begin(), vals.end());
        for (int t = 0; t < k; t++) g[si + t][t] = vals[t];
    }
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j > 0) out += ' ';
            out += to_string(g[i][j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

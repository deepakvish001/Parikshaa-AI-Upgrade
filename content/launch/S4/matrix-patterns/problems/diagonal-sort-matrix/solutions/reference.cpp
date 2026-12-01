#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> g[i][j];
    // every slant (i - j fixed) starts in column 0 or in row 0:
    // (n - 1, 0), ..., (0, 0), then (0, 1), ..., (0, m - 1)
    vector<pair<int, int>> starts;
    for (int i = n - 1; i >= 0; i--) starts.push_back({i, 0});
    for (int j = 1; j < m; j++) starts.push_back({0, j});
    int done = 0;
    vector<int> vals;
    for (auto [si, sj] : starts) {
        int k = min(n - si, m - sj);   // cells on this slant
        vals.assign(k, 0);
        for (int t = 0; t < k; t++) vals[t] = g[si + t][sj + t];
        sort(vals.begin(), vals.end());
        for (int t = 0; t < k; t++) g[si + t][sj + t] = vals[t];
        done++;   // viz: slant
    }
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j > 0) out += ' ';
            out += to_string(g[i][j]);
        }
        out += '\n';   // viz: row
    }
    cout << out;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Wrong: adds the four sides as four full lines: the top row, the bottom row, the left column
// and the right column. Each corner sits on two sides, so every corner is added twice.
long long borderSum(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    long long total = 0;
    for (int c = 0; c < m; c++) total += g[0][c];
    for (int c = 0; c < m; c++) total += g[n - 1][c];
    for (int r = 0; r < n; r++) total += g[r][0];
    for (int r = 0; r < n; r++) total += g[r][m - 1];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    cout << borderSum(g) << '\n';
    return 0;
}

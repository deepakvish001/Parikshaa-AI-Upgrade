#include <bits/stdc++.h>
using namespace std;

// Wrong: total is made once, before the row loop, and never set back to 0. So sums[1] is
// row 0 plus row 1, sums[2] is the first three rows, and so on: a running total.
vector<int> rowSums(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<int> sums(n, 0);
    int total = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            total += g[r][c];
        }
        sums[r] = total;
    }
    return sums;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<int> sums = rowSums(g);
    for (int r = 0; r < n; r++) cout << sums[r] << '\n';
    return 0;
}

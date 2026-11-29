#include <bits/stdc++.h>
using namespace std;

// Wrong: uses >= when it scans a row, so on a tie a later column takes over and the column
// printed is the last max, not the first. The overall answer moves with it.
int firstMaxIndex(const vector<int>& row) {
    int bestC = 0;
    for (int c = 1; c < (int)row.size(); c++) {
        if (row[c] >= row[bestC]) bestC = c;
    }
    return bestC;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    int bestR = 0, bestC = -1;
    for (int r = 0; r < n; r++) {
        int c = firstMaxIndex(g[r]);
        cout << g[r][c] << ' ' << c + 1 << '\n';
        if (bestC == -1 || g[r][c] > g[bestR][bestC]) {
            bestR = r;
            bestC = c;
        }
    }
    cout << bestR + 1 << ' ' << bestC + 1 << '\n';
    return 0;
}

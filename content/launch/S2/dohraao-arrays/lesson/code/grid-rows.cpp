#include <bits/stdc++.h>
using namespace std;

// For a grid of marks: the row with the highest total, and the column with the lowest.
int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (int& x : row) cin >> x;
    int bestRow = 0;
    long long bestRowSum = LLONG_MIN;
    for (int r = 0; r < n; r++) {
        long long s = 0;
        for (int c = 0; c < m; c++) s += g[r][c];
        if (s > bestRowSum) { bestRowSum = s; bestRow = r; }
    }
    int worstCol = 0;
    long long worstColSum = LLONG_MAX;
    for (int c = 0; c < m; c++) {
        long long s = 0;
        for (int r = 0; r < n; r++) s += g[r][c];
        if (s < worstColSum) { worstColSum = s; worstCol = c; }
    }
    cout << "best row " << bestRow << " (" << bestRowSum << "), weakest column " << worstCol << " (" << worstColSum << ")\n";
    return 0;
}

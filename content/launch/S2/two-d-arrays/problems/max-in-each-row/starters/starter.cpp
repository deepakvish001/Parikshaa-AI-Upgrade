#include <bits/stdc++.h>
using namespace std;

// Return the column (from 0) of the biggest value in row. On a tie, the first one wins.
int firstMaxIndex(const vector<int>& row) {
    int bestC = 0;
    // TODO: your code here
    return bestC;
}

// cols[r] is the first max column of row r. Return (row, column) of the biggest cell,
// the first one in row-major order on a tie.
pair<int, int> overallBest(const vector<vector<int>>& g, const vector<int>& cols) {
    int bestR = 0;
    int bestC = 0;
    // TODO: your code here
    return {bestR, bestC};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<int> cols(n);
    string out;
    for (int r = 0; r < n; r++) {
        int c = firstMaxIndex(g[r]);
        cols[r] = c;
        out += to_string(g[r][c]) + " " + to_string(c + 1) + "\n";
    }
    pair<int, int> best = overallBest(g, cols);
    out += to_string(best.first + 1) + " " + to_string(best.second + 1) + "\n";
    cout << out;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Return |sum of the main diagonal - sum of the other diagonal| of the n x n grid g.
long long diagonalDifference(const vector<vector<int>>& g) {
    int n = g.size();
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> g(n, vector<int>(n));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) cin >> g[r][c];
    cout << diagonalDifference(g) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Return the 0-based index of the row with the largest sum (first one on a tie).
int bestRow(const vector<vector<int>>& g) {
    // TODO: your code here
    return 0;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    cout << bestRow(g) << '\n';
    return 0;
}

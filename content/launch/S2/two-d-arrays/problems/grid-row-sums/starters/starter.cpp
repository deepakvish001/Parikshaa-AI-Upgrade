#include <bits/stdc++.h>
using namespace std;

// Return n numbers: box r holds the total of row r of the grid g.
vector<int> rowSums(const vector<vector<int>>& g) {
    int n = g.size();
    vector<int> sums(n, 0);
    // TODO: your code here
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
    string out;
    for (int r = 0; r < n; r++) {
        out += to_string(sums[r]);
        out += '\n';
    }
    cout << out;
    return 0;
}

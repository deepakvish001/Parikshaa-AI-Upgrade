#include <bits/stdc++.h>
using namespace std;

// sums[r] is the total of row r. Every row starts again from 0.
vector<int> rowSums(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<int> sums(n, 0);
    for (int r = 0; r < n; r++) {
        int total = 0;
        for (int c = 0; c < m; c++) {
            total += g[r][c];  // viz: add
        }
        sums[r] = total;  // viz: done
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
    string out;
    for (int r = 0; r < n; r++) {
        out += to_string(sums[r]);
        out += '\n';
    }
    cout << out;
    return 0;
}

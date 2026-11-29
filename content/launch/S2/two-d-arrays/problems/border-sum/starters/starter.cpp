#include <bits/stdc++.h>
using namespace std;

// Return the sum of the cells on the outer border of the grid g, each cell counted once.
long long borderSum(const vector<vector<int>>& g) {
    long long total = 0;
    // TODO: your code here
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

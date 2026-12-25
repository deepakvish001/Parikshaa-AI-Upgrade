#include <bits/stdc++.h>
using namespace std;

// Update grid after k whistles.
void turnCards(vector<vector<int>>& grid, long long k) {
    int n = grid.size(), m = grid[0].size();
    for (int d = 0; d < min(n, m) / 2; d++) {
        vector<pair<int, int>> cells;
        for (int c = d; c < m - d; c++) cells.push_back({d, c});
        for (int r = d + 1; r < n - d; r++) cells.push_back({r, m - 1 - d});
        for (int c = m - 2 - d; c >= d; c--) cells.push_back({n - 1 - d, c});
        for (int r = n - 2 - d; r > d; r--) cells.push_back({r, d});
        int len = cells.size();
        vector<int> vals;
        for (auto& [r, c] : cells) vals.push_back(grid[r][c]);
        int shift = d % 2 == 0 ? k % len : (len - k % len) % len;
        for (int i = 0; i < len; i++) {
            auto [r, c] = cells[(i + shift) % len];
            grid[r][c] = vals[i];  // viz: move
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<int>> grid(n, vector<int>(m));
    for (auto& row : grid)
        for (int& v : row) cin >> v;
    turnCards(grid, k);
    for (auto& row : grid) {
        for (int v : row) cout << v << ' ';
        cout << '\n';
    }
    return 0;
}

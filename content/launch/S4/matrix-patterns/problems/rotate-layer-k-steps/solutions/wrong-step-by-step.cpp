#include <bits/stdc++.h>
using namespace std;

// Correct moves, but it obeys the whistle literally: k times it moves every ring 1 step.
// With k up to 10^9 that is up to 10^9 passes over the grid, and it never uses k % L.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<int>> grid(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> grid[i][j];
    int rings = (min(n, m) + 1) / 2;
    vector<vector<pair<int, int>>> all(rings);
    for (int t = 0; t < rings; t++) {
        int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
        auto &cells = all[t];
        for (int j = left; j <= right; j++) cells.push_back({top, j});
        for (int i = top + 1; i <= bottom; i++) cells.push_back({i, right});
        if (top < bottom)
            for (int j = right - 1; j >= left; j--) cells.push_back({bottom, j});
        if (left < right)
            for (int i = bottom - 1; i > top; i--) cells.push_back({i, left});
    }
    for (long long step = 0; step < k; step++) {
        for (auto &cells : all) {
            int L = cells.size();
            int last = grid[cells[L - 1].first][cells[L - 1].second];
            for (int p = L - 1; p > 0; p--) grid[cells[p].first][cells[p].second] = grid[cells[p - 1].first][cells[p - 1].second];
            grid[cells[0].first][cells[0].second] = last;
        }
    }
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j) out += ' ';
            out += to_string(grid[i][j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

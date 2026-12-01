#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<int>> grid(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> grid[i][j];
    int rings = (min(n, m) + 1) / 2;   // a middle row, column or tile is a ring too
    for (int t = 0; t < rings; t++) {
        int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
        vector<pair<int, int>> cells;   // (row, col) of ring t, clockwise from its top-left tile
        for (int j = left; j <= right; j++) cells.push_back({top, j});
        for (int i = top + 1; i <= bottom; i++) cells.push_back({i, right});
        if (top < bottom)   // a ring that is 1 row has no separate bottom side
            for (int j = right - 1; j >= left; j--) cells.push_back({bottom, j});
        if (left < right)   // a ring that is 1 column has no separate left side
            for (int i = bottom - 1; i > top; i--) cells.push_back({i, left});
        vector<int> ring;
        for (auto [i, j] : cells) ring.push_back(grid[i][j]);
        int L = ring.size();   // viz: read
        int s = (int)(k % L);
        vector<int> moved(ring.end() - s, ring.end()); moved.insert(moved.end(), ring.begin(), ring.end() - s);   // viz: shift
        for (int p = 0; p < L; p++) grid[cells[p].first][cells[p].second] = moved[p];
    }
    string out;
    for (int i = 0; i < n; i++) {
        string line;
        for (int j = 0; j < m; j++) {
            if (j) line += ' ';
            line += to_string(grid[i][j]);
        }
        out += line + '\n';   // viz: row
    }
    cout << out;
    return 0;
}

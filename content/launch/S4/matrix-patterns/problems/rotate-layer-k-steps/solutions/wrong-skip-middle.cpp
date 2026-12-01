#include <bits/stdc++.h>
using namespace std;

// Counts the rings as min(n, m) / 2. When min(n, m) is odd, the middle row or column
// (a ring of its own) is never turned and keeps its old cards.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<int>> grid(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> grid[i][j];
    int rings = min(n, m) / 2;
    for (int t = 0; t < rings; t++) {
        int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
        vector<pair<int, int>> cells;
        for (int j = left; j <= right; j++) cells.push_back({top, j});
        for (int i = top + 1; i <= bottom; i++) cells.push_back({i, right});
        for (int j = right - 1; j >= left; j--) cells.push_back({bottom, j});
        for (int i = bottom - 1; i > top; i--) cells.push_back({i, left});
        vector<int> ring;
        for (auto [i, j] : cells) ring.push_back(grid[i][j]);
        int L = ring.size();
        int s = (int)(k % L);
        for (int p = 0; p < L; p++) grid[cells[p].first][cells[p].second] = ring[(p - s + L) % L];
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

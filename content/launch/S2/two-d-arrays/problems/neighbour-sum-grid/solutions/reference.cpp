#include <bits/stdc++.h>
using namespace std;

// The 4 neighbours: up, down, left, right.
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

// Return a new grid: s[r][c] is the sum of the neighbours of (r, c) inside the grid, not the cell itself.
vector<vector<int>> neighbourSums(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> s(n, vector<int>(m, 0));
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            int total = 0;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k];
                int nc = c + dc[k];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                total += g[nr][nc];
            }
            s[r][c] = total;  // viz: write
        }
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<vector<int>> s = neighbourSums(g);
    string out;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (c > 0) out += ' ';
            out += to_string(s[r][c]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

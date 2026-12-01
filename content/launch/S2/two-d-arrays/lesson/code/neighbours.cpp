#include <bits/stdc++.h>
using namespace std;

// Up, down, left, right as (row change, column change).
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    // Count the "peaks": cells bigger than every neighbour that exists.
    int peaks = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) {
            bool peak = true;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;   // outside the grid: skip
                if (g[nr][nc] >= g[r][c]) peak = false;
            }
            if (peak) peaks++;
        }
    cout << "peaks " << peaks << '\n';
    return 0;
}

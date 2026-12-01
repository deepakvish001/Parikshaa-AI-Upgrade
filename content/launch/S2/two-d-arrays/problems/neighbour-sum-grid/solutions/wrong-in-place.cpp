#include <bits/stdc++.h>
using namespace std;

const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

// Wrong: writes each sum straight back into g instead of into a second grid. A later cell then
// adds its up and left neighbours after they were already replaced by their own sums.
void neighbourSums(vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            int total = 0;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k];
                int nc = c + dc[k];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                total += g[nr][nc];
            }
            g[r][c] = total;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    neighbourSums(g);
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (c > 0) cout << ' ';
            cout << g[r][c];
        }
        cout << '\n';
    }
    return 0;
}

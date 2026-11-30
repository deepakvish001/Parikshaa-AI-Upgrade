#include <bits/stdc++.h>
using namespace std;

// The 4 neighbours: up, down, left, right.
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

// A peak is strictly bigger than every neighbour it has. Missing neighbours are skipped.
int countPeaks(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    int peaks = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            bool isPeak = true;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k];
                int nc = c + dc[k];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                if (g[nr][nc] >= g[r][c]) {
                    isPeak = false;  // viz: beaten
                    break;
                }
            }
            if (isPeak) {
                peaks++;  // viz: peak
            }
        }
    }
    return peaks;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    cout << countPeaks(g) << '\n';
    return 0;
}

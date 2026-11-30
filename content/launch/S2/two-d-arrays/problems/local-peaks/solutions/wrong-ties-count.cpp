#include <bits/stdc++.h>
using namespace std;

const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

// Wrong: a cell counts as a peak when it is >= every neighbour, so a flat patch of equal
// cells is counted as many peaks. A peak must be strictly bigger.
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
                if (g[nr][nc] > g[r][c]) isPeak = false;
            }
            if (isPeak) peaks++;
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

#include <bits/stdc++.h>
using namespace std;

// Up, down, left, right as (row change, column change).
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

// A land cell is lone when none of its 4 neighbours inside the map is land.
int countLone(const vector<string>& g) {
    int n = g.size();
    int m = g[0].size();
    int lone = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (g[r][c] != '#') continue;
            int friends = 0;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k];
                int nc = c + dc[k];
                if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[nr][nc] == '#') friends++;
            }
            if (friends == 0) {
                lone++;  // viz: lone
            }
        }
    }
    return lone;
}

// A cell is on the border when it is in the first or last row (n) or the first or last column (m).
int countBorder(const vector<string>& g) {
    int n = g.size();
    int m = g[0].size();
    int border = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (g[r][c] == '#' && (r == 0 || r == n - 1 || c == 0 || c == m - 1)) {
                border++;  // viz: border
            }
        }
    }
    return border;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    cout << countLone(g) << ' ' << countBorder(g) << '\n';
    return 0;
}

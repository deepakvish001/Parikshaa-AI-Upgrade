#include <bits/stdc++.h>
using namespace std;

const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

int countLone(const vector<string>& g) {
    int n = g.size(), m = g[0].size(), lone = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) {
            if (g[r][c] != '#') continue;
            int friends = 0;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[nr][nc] == '#') friends++;
            }
            if (friends == 0) lone++;
        }
    return lone;
}

// Wrong: the last-row test uses m (the number of columns) instead of n, so the last row is
// missed when n < m, and row m - 1 is wrongly counted as border when n > m.
int countBorder(const vector<string>& g) {
    int n = g.size(), m = g[0].size(), border = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++)
            if (g[r][c] == '#' && (r == 0 || r == m - 1 || c == 0 || c == m - 1)) border++;
    return border;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    cout << countLone(g) << ' ' << countBorder(g) << '\n';
    return 0;
}

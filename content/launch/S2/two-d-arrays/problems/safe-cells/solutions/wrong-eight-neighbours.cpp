#include <bits/stdc++.h>
using namespace std;

// Wrong: counts mines among all 8 cells around, the corners too. The game asks for the 4
// neighbours only (up, down, left, right), so a mine that touches only by a corner is counted.
const int dr[8] = {-1, -1, -1, 0, 0, 1, 1, 1};
const int dc[8] = {-1, 0, 1, -1, 1, -1, 0, 1};

vector<string> markCounts(const vector<string>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<string> result = g;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (g[r][c] == '*') continue;
            int mines = 0;
            for (int k = 0; k < 8; k++) {
                int nr = r + dr[k];
                int nc = c + dc[k];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                if (g[nr][nc] == '*') mines++;
            }
            result[r][c] = char('0' + mines);
        }
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    vector<string> result = markCounts(g);
    for (int r = 0; r < n; r++) cout << result[r] << '\n';
    return 0;
}

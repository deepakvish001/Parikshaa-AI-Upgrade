#include <bits/stdc++.h>
using namespace std;

// 1 painted flag per tile; count goes up only when a tile is painted for the
// first time. The helper checks the edge before it reads the grid.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, r, c;
    cin >> n >> m >> r >> c;
    r--, c--;
    vector<string> grid(n);
    for (auto& row : grid) cin >> row;
    string cmds;
    cin >> cmds;
    auto inside = [&](int nr, int nc) { return 0 <= nr && nr < n && 0 <= nc && nc < m; };
    auto canEnter = [&](int nr, int nc) { return inside(nr, nc) && grid[nr][nc] == '.'; };
    vector<char> painted((size_t)n * m, 0);
    painted[(size_t)r * m + c] = 1;  // the start tile is painted before any command
    long long count = 1;
    for (char ch : cmds) {
        int nr = r, nc = c;
        if (ch == 'U') nr--;
        else if (ch == 'D') nr++;
        else if (ch == 'L') nc--;
        else nc++;
        if (canEnter(nr, nc)) {
            r = nr, c = nc;
            if (!painted[(size_t)r * m + c]) {
                painted[(size_t)r * m + c] = 1;
                count++;
            }
        }
        int row = r + 1, col = c + 1;                                          // viz: move
        (void)row, (void)col;
    }
    string out = to_string(count) + "\n" + to_string(r + 1) + " " + to_string(c + 1) + "\n";  // viz: answer
    cout << out;
    return 0;
}

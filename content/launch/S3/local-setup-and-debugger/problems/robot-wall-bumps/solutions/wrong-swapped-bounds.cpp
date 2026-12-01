#include <bits/stdc++.h>
using namespace std;

// Bug: the edge test compares the row with cols and the column with rows. On a square grid
// that is the same thing, so square tests pass; on a 2 x 5 grid a column of 2 already looks
// "off the grid", and a row of 3 or 4 would look fine.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols;
    cin >> rows >> cols;
    vector<string> g(rows);
    int r = 0, c = 0;
    for (int i = 0; i < rows; i++) {
        cin >> g[i];
        size_t j = g[i].find('S');
        if (j != string::npos) r = i, c = (int)j;
    }
    int m;
    string cmds;
    cin >> m >> cmds;
    long long bumps = 0;
    for (char ch : cmds) {
        int dr = 0, dc = 0;
        if (ch == 'U') dr = -1;
        else if (ch == 'D') dr = 1;
        else if (ch == 'L') dc = -1;
        else dc = 1;
        int nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= cols || nc < 0 || nc >= rows || g[nr][nc] == '#') {
            bumps++;
        } else {
            r = nr, c = nc;
        }
    }
    cout << r + 1 << ' ' << c + 1 << ' ' << bumps << '\n';
    return 0;
}

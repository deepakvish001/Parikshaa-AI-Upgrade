#include <bits/stdc++.h>
using namespace std;

// Bug: = instead of ==. g[nr][nc] = '#' WRITES a wall into the next cell and the value of
// the expression is '#' (35), which is true. So every command is a bump, the robot never moves,
// and the walls spread. -Wall warns: "suggest parentheses around assignment".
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
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) {
            bumps++;
            continue;
        }
        if (g[nr][nc] = '#') {
            bumps++;
            continue;
        }
        r = nr, c = nc;
    }
    cout << r + 1 << ' ' << c + 1 << ' ' << bumps << '\n';
    return 0;
}

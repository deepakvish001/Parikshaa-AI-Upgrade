#include <bits/stdc++.h>
using namespace std;

// Bug: only walls count as bumps; the edge test is missing. A step off the grid reads
// g[-1], g[rows], g[r][-1] or g[r][cols]: bytes outside the grid. Usually they are not '#',
// so the robot walks off the map; the next read is even further out, and the program
// prints a wrong cell, or crashes.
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
        if (g[nr][nc] == '#') {
            bumps++;
        } else {
            r = nr, c = nc;
        }
    }
    cout << r + 1 << ' ' << c + 1 << ' ' << bumps << '\n';
    return 0;
}

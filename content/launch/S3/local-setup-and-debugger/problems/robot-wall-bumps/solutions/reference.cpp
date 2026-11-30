#include <bits/stdc++.h>
using namespace std;

// Rows are numbered from the top, columns from the left, both from 0 inside the program.
// Before g[nr][nc] is read, nr must be in 0..rows-1 and nc in 0..cols-1: rows go with
// rows, columns with columns. || stops at the first true test, so the read is safe.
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
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || g[nr][nc] == '#') {
            bumps++;                                                           // viz: bump
        } else {
            r = nr, c = nc;                                                    // viz: move
        }
    }
    cout << r + 1 << ' ' << c + 1 << ' ' << bumps << '\n';                     // viz: done
    return 0;
}

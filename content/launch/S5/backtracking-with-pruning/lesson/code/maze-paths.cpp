#include <bits/stdc++.h>
using namespace std;

int R, C;
const int DR[4] = {1, 0, 0, -1};
const int DC[4] = {0, -1, 1, 0};
const char NAME[4] = {'D', 'L', 'R', 'U'};
string path;                 // the moves so far; push_back and pop_back
vector<string> paths;

// Walk from (r, c) to the bottom-right cell without stepping on a cell twice.
void walk(vector<string>& g, int r, int c) {
    if (r == R - 1 && c == C - 1) {
        paths.push_back(path);
        return;
    }
    g[r][c] = '#';                               // mark: we are standing here
    for (int d = 0; d < 4; d++) {
        int nr = r + DR[d], nc = c + DC[d];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C || g[nr][nc] == '#') continue;
        path.push_back(NAME[d]);                 // choose
        walk(g, nr, nc);                         // explore
        path.pop_back();                         // unchoose
    }
    g[r][c] = '.';                               // unmark on the way back
}

int main() {
    vector<string> g = {"....", ".#..", "...."};
    R = g.size();
    C = g[0].size();
    walk(g, 0, 0);
    cout << paths.size() << " paths\n";
    for (auto& p : paths) cout << p << "\n";
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int R, C, FULL, BEST = 1000000000;
vector<string> G;
vector<char> onPath;

void go(int y, int x, int keys, int steps) {
    if (keys == FULL) {
        BEST = min(BEST, steps);
        return;
    }
    if (steps + 1 >= BEST) return;
    const int dy[4] = {0, 1, 0, -1};
    const int dx[4] = {1, 0, -1, 0};
    for (int d = 0; d < 4; d++) {
        int a = y + dy[d], b = x + dx[d];
        if (a < 0 || b < 0 || a >= R || b >= C) continue;
        char ch = G[a][b];
        if (ch == '#') continue;
        int have = keys;
        if (ch >= 'a' && ch <= 'f') have |= 1 << (ch - 'a');
        else if (ch >= 'A' && ch <= 'F' && !(keys >> (ch - 'A') & 1)) continue;
        int id = (a * C + b) * 64 + have;
        if (onPath[id]) continue;
        onPath[id] = 1;
        go(a, b, have, steps + 1);
        onPath[id] = 0;
    }
}

int main() {
    cin >> R >> C;
    G.resize(R);
    for (auto& row : G) cin >> row;
    int total = 0, sy = 0, sx = 0;
    for (int y = 0; y < R; y++)
        for (int x = 0; x < C; x++) {
            if (G[y][x] >= 'a' && G[y][x] <= 'f') total++;
            if (G[y][x] == '@') { sy = y; sx = x; }
        }
    FULL = (1 << total) - 1;
    onPath.assign(R * C * 64, 0);
    onPath[(sy * C + sx) * 64] = 1;
    go(sy, sx, 0, 0);
    cout << (BEST == 1000000000 ? -1 : BEST) << '\n';
}

#include <bits/stdc++.h>
using namespace std;

const int SHAPES[8][4][2] = {
    {{0, 0}, {0, 1}, {0, 2}, {1, 0}}, {{0, 0}, {0, 1}, {0, 2}, {1, 2}},
    {{0, 0}, {0, 1}, {1, 0}, {2, 0}}, {{0, 0}, {0, 1}, {1, 1}, {2, 1}},
    {{0, 0}, {1, -2}, {1, -1}, {1, 0}}, {{0, 0}, {1, 0}, {1, 1}, {1, 2}},
    {{0, 0}, {1, 0}, {2, -1}, {2, 0}}, {{0, 0}, {1, 0}, {2, 0}, {2, 1}}};

typedef vector<vector<int>> Grid;

bool go(Grid& cells, int h, int w, int at, int left, int skip) {
    while (at < h * w && cells[at / w][at % w]) at++;
    if (left == 0 || at == h * w) return left == 0;
    int r = at / w, c = at % w;
    for (auto& shape : SHAPES) {
        bool ok = true;
        for (auto& s : shape) {
            int x = r + s[0], y = c + s[1];
            if (x >= h || y < 0 || y >= w || cells[x][y]) ok = false;
        }
        if (!ok) continue;
        for (auto& s : shape) cells[r + s[0]][c + s[1]] = left;
        if (go(cells, h, w, at + 1, left - 1, skip)) return true;  // viz: piece
        for (auto& s : shape) cells[r + s[0]][c + s[1]] = 0;
    }
    return skip > 0 && go(cells, h, w, at + 1, left, skip - 1);
}

// a best filling of a small tray, found by search
Grid solveSmall(int h, int w) {
    Grid cells(h, vector<int>(w, 0));
    int pieces = h * w / 4 - (h * w % 8 == 4);
    go(cells, h, w, 0, pieces, h * w - 4 * pieces);
    return cells;
}

int stamp(Grid& tray, const Grid& block, int top, int left, bool turned, int used) {
    int most = 0;
    for (int x = 0; x < (int)block.size(); x++) {
        for (int y = 0; y < (int)block[x].size(); y++) {
            int v = block[x][y];
            if (!v) continue;
            most = max(most, v);
            if (turned) tray[top + y][left + x] = used + v;
            else tray[top + x][left + y] = used + v;
        }
    }
    return used + most;
}

// Return n rows: 0 for an empty square, else the number of its piece.
vector<vector<int>> packTray(int n, int m) {
    Grid tray(n, vector<int>(m, 0));
    if (n == 1 || m == 1) return tray;
    Grid two = solveSmall(2, 8), three = solveSmall(3, 8);
    int used = 0, h = n, w = m;
    while (w > 9) {
        w -= 8;
        for (int at = 0; at < h;) {
            const Grid& block = (h - at) % 2 ? three : two;
            used = stamp(tray, block, at, w, false, used);
            at += block.size();
        }
    }
    while (h > 9) {
        h -= 8;
        for (int at = 0; at < w;) {
            const Grid& block = (w - at) % 2 ? three : two;
            used = stamp(tray, block, h, at, true, used);
            at += block.size();
        }
    }
    stamp(tray, solveSmall(h, w), 0, 0, false, used);
    return tray;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    int k = 0;
    string out;
    for (auto& row : packTray(n, m)) {
        for (int v : row) {
            k = max(k, v);
            out += to_string(v) + " ";
        }
        out.back() = '\n';
    }
    cout << k << '\n' << out;
    return 0;
}

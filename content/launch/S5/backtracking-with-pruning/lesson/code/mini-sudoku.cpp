#include <bits/stdc++.h>
using namespace std;

// 4 x 4 sudoku: digits 1..4, once in every row, column and 2 x 2 box. 0 = empty.
int g[4][4];
bool rowHas[4][5], colHas[4][5], boxHas[4][5];
long long calls, solutions;
int answer[4][4];

int box(int r, int c) { return (r / 2) * 2 + c / 2; }

bool allowed(int r, int c, int d) { return !rowHas[r][d] && !colHas[c][d] && !boxHas[box(r, c)][d]; }

void put(int r, int c, int d, bool on) {
    g[r][c] = on ? d : 0;
    rowHas[r][d] = colHas[c][d] = boxHas[box(r, c)][d] = on;
}

// smart = false: take the first empty cell. smart = true: take the empty cell with the fewest choices.
void solve(bool smart) {
    calls++;
    int br = -1, bc = -1, best = 5;
    for (int r = 0; r < 4; r++)
        for (int c = 0; c < 4; c++) {
            if (g[r][c] != 0) continue;
            int options = 0;
            for (int d = 1; d <= 4; d++) options += allowed(r, c, d);
            if (br == -1 || (smart && options < best)) { br = r; bc = c; best = options; }
        }
    if (br == -1) {                       // no empty cell left: solved
        if (solutions++ == 0) memcpy(answer, g, sizeof g);
        return;
    }
    for (int d = 1; d <= 4; d++) {
        if (!allowed(br, bc, d)) continue;
        put(br, bc, d, true);             // choose
        solve(smart);                     // explore
        put(br, bc, d, false);            // unchoose
    }
}

int main() {
    const int start[4][4] = {{0, 0, 0, 0}, {0, 4, 1, 0}, {2, 0, 0, 3}, {0, 0, 0, 0}};
    for (int smart = 0; smart <= 1; smart++) {
        memset(rowHas, 0, sizeof rowHas);
        memset(colHas, 0, sizeof colHas);
        memset(boxHas, 0, sizeof boxHas);
        for (int r = 0; r < 4; r++)
            for (int c = 0; c < 4; c++) {
                g[r][c] = 0;
                if (start[r][c]) put(r, c, start[r][c], true);
            }
        calls = solutions = 0;
        solve(smart == 1);
        cout << (smart ? "fewest choices first: " : "first empty cell: ") << solutions << " solution(s), " << calls << " calls\n";
    }
    for (int r = 0; r < 4; r++)
        cout << answer[r][0] << " " << answer[r][1] << " " << answer[r][2] << " " << answer[r][3] << "\n";
    return 0;
}

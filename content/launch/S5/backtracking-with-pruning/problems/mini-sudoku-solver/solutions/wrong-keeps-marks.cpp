#include <bits/stdc++.h>
using namespace std;

int grid[6][6];
int rowUsed[6], colUsed[6], boxUsed[6];

int boxOf(int r, int c) { return (r / 2) * 2 + c / 3; }

bool fillGrid(int left) {
    if (left == 0) return true;
    int bestR = -1, bestC = -1, bestCount = 7;
    for (int r = 0; r < 6; r++)
        for (int c = 0; c < 6; c++)
            if (grid[r][c] == 0) {
                int used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
                int count = 6 - __builtin_popcount(used >> 1);
                if (count < bestCount) { bestR = r; bestC = c; bestCount = count; }
            }
    if (bestCount == 0) return false;
    int r = bestR, c = bestC;
    int used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
    for (int d = 1; d <= 6; d++) {
        if (used >> d & 1) continue;
        grid[r][c] = d;
        rowUsed[r] |= 1 << d;
        colUsed[c] |= 1 << d;
        boxUsed[boxOf(r, c)] |= 1 << d;
        if (fillGrid(left - 1)) return true;
        // Bug: the cell is emptied again, but its three marks are never cleared, so after the
        // first wrong guess the digit stays "used" in that row, column and box.
        grid[r][c] = 0;
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        memset(rowUsed, 0, sizeof rowUsed);
        memset(colUsed, 0, sizeof colUsed);
        memset(boxUsed, 0, sizeof boxUsed);
        int left = 0;
        for (int r = 0; r < 6; r++) {
            string line;
            cin >> line;
            for (int c = 0; c < 6; c++) {
                grid[r][c] = 0;
                if (line[c] == '.') { left++; continue; }
                int d = line[c] - '0';
                grid[r][c] = d;
                rowUsed[r] |= 1 << d;
                colUsed[c] |= 1 << d;
                boxUsed[boxOf(r, c)] |= 1 << d;
            }
        }
        fillGrid(left);
        for (int r = 0; r < 6; r++) {
            for (int c = 0; c < 6; c++) cout << grid[r][c];
            cout << '\n';
        }
    }
    return 0;
}

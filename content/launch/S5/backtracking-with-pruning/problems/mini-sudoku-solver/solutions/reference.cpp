#include <bits/stdc++.h>
using namespace std;

int grid[6][6];   // 0 for an empty cell, else the digit 1..6
int rowUsed[6], colUsed[6], boxUsed[6];  // bit d set when digit d is already in that row / column / box

// Boxes are 2 rows by 3 columns: 3 bands of rows (r / 2) and 2 stacks of columns (c / 3).
int boxOf(int r, int c) { return (r / 2) * 2 + c / 3; }

// Write digit d into (r, c) and set its three marks, or erase it and clear them.
void put(int r, int c, int d, bool on) {
    int bit = 1 << d;
    grid[r][c] = on ? d : 0;
    rowUsed[r] ^= bit;
    colUsed[c] ^= bit;
    boxUsed[boxOf(r, c)] ^= bit;
}

// left empty cells remain. Fill them all so that every row, column and box has 1..6 once.
// Return true when the grid is complete (it is then left filled in).
bool fillGrid(int left) {
    if (left == 0) return true;  // viz: done
    // Fewest choices first: find the empty cell with the fewest allowed digits.
    int bestR = -1, bestC = -1, bestCount = 7;
    for (int r = 0; r < 6; r++)
        for (int c = 0; c < 6; c++)
            if (grid[r][c] == 0) {
                int used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
                int count = 6 - __builtin_popcount(used >> 1);
                if (count < bestCount) { bestR = r; bestC = c; bestCount = count; }
            }
    int r = bestR, c = bestC;
    int options = bestCount;  // viz: pick
    if (options == 0) return false;  // some empty cell has no digit left: this branch is dead
    int used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
    for (int d = 1; d <= 6; d++) {
        if (used >> d & 1) continue;
        put(r, c, d, true);  // viz: place
        if (fillGrid(left - 1)) return true;
        put(r, c, d, false);
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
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
                if (line[c] == '.') left++;
                else put(r, c, line[c] - '0', true);
            }
        }
        fillGrid(left);
        for (int r = 0; r < 6; r++) {
            for (int c = 0; c < 6; c++) out += char('0' + grid[r][c]);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}

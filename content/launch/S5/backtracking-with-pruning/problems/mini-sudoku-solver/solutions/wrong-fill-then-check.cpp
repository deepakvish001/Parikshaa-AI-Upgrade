#include <bits/stdc++.h>
using namespace std;

int grid[6][6];
vector<pair<int, int>> emptyCells;

// Slow idea: put any digit 1..6 into every empty cell and check the rules only when the grid
// is full. Correct, but with k empty cells it tries up to 6^k grids (6^26 ≈ 1.7 · 10^20).
bool gridOk() {
    for (int i = 0; i < 6; i++) {
        int rowSeen = 0, colSeen = 0, boxSeen = 0;
        for (int j = 0; j < 6; j++) {
            int a = 1 << grid[i][j], b = 1 << grid[j][i];
            int br = (i / 2) * 2 + j / 3, bc = (i % 2) * 3 + j % 3;
            int x = 1 << grid[br][bc];
            if ((rowSeen & a) || (colSeen & b) || (boxSeen & x)) return false;
            rowSeen |= a; colSeen |= b; boxSeen |= x;
        }
    }
    return true;
}

bool tryAll(int k) {
    if (k == (int)emptyCells.size()) return gridOk();
    auto [r, c] = emptyCells[k];
    for (int d = 1; d <= 6; d++) {
        grid[r][c] = d;
        if (tryAll(k + 1)) return true;
    }
    grid[r][c] = 0;
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        emptyCells.clear();
        for (int r = 0; r < 6; r++) {
            string line;
            cin >> line;
            for (int c = 0; c < 6; c++) {
                grid[r][c] = line[c] == '.' ? 0 : line[c] - '0';
                if (line[c] == '.') emptyCells.push_back({r, c});
            }
        }
        tryAll(0);
        for (int r = 0; r < 6; r++) {
            for (int c = 0; c < 6; c++) cout << grid[r][c];
            cout << '\n';
        }
    }
    return 0;
}

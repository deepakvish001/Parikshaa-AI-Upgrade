#include <bits/stdc++.h>
using namespace std;

int n;
vector<string> grid;
int colOf[12];

// Slow idea: give every row any column (n^n ways) and check the whole board only at the end.
// It is correct, but for n = 12 there are 12^12 ≈ 8.9 · 10^12 leaves.
bool boardOk() {
    for (int r = 0; r < n; r++)
        if (grid[r][colOf[r]] == '#') return false;
    for (int r1 = 0; r1 < n; r1++)
        for (int r2 = r1 + 1; r2 < n; r2++) {
            int d = colOf[r1] - colOf[r2];
            if (d == 0 || d == r2 - r1 || -d == r2 - r1) return false;
        }
    return true;
}

long long tryAll(int row) {
    if (row == n) return boardOk() ? 1 : 0;
    long long total = 0;
    for (int c = 0; c < n; c++) {
        colOf[row] = c;
        total += tryAll(row + 1);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    grid.resize(n);
    for (auto& s : grid) cin >> s;
    cout << tryAll(0) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int n, full;
vector<int> freeMask;  // bit c of freeMask[r] is set when cell (r, c) is '.'

// Rows 0 .. row - 1 already hold a queen each. Bit c of cols is set when column c is taken;
// bit c of diag1 / diag2 is set when an earlier queen attacks (row, c) along a diagonal.
// Return how many ways rows row .. n - 1 can be finished.
long long countPlacements(int row, int cols, int diag1, int diag2) {
    if (row == n) return 1;  // viz: base
    long long total = 0;
    // Open columns: the cell is free and no earlier queen attacks it.
    // Blocked cells do not stop attacks, so the masks ignore them.
    int avail = freeMask[row] & ~(cols | diag1 | diag2);
    while (avail) {
        int bit = avail & -avail;  // the lowest open column
        avail ^= bit;
        int col = __builtin_ctz(bit);  // viz: place
        (void)col;
        // Choose (row, col) and explore the next row; the old masks stay as they were.
        // diag1 moves one column right per row, diag2 one column left.
        total += countPlacements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    full = (1 << n) - 1;
    freeMask.assign(n, 0);
    for (int r = 0; r < n; r++) {
        string line;
        cin >> line;
        for (int c = 0; c < n; c++)
            if (line[c] == '.') freeMask[r] |= 1 << c;
    }
    cout << countPlacements(0, 0, 0, 0) << '\n';
    return 0;
}

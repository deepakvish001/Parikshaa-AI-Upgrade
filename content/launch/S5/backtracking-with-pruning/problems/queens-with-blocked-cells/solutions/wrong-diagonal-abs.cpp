#include <bits/stdc++.h>
using namespace std;

int n;
vector<string> grid;
bool colUsed[12], diagSum[24], diagDiff[24];

long long countPlacements(int row) {
    if (row == n) return 1;
    long long total = 0;
    for (int c = 0; c < n; c++) {
        // Bug: abs(row - c) puts the diagonals r - c = k and r - c = -k in one slot,
        // so a queen also "blocks" a diagonal it is not on. The index stays in 0 .. n - 1.
        int dd = abs(row - c);
        if (grid[row][c] == '#' || colUsed[c] || diagSum[row + c] || diagDiff[dd]) continue;
        colUsed[c] = diagSum[row + c] = diagDiff[dd] = true;
        total += countPlacements(row + 1);
        colUsed[c] = diagSum[row + c] = diagDiff[dd] = false;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    grid.resize(n);
    for (auto& s : grid) cin >> s;
    cout << countPlacements(0) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int r, c;
vector<int> rowNeed, colNeed, rowSum, colSum;

int fill(int cell) {
    // Slots 0..cell-1 (row by row) are filled. Count the ways to fill the rest.
    if (cell == r * c) {
        int done = 1;  // viz: done
        return done;
    }
    int i = cell / c, j = cell % c;
    int kr = c - 1 - j;  // empty slots left in row i after this one
    int kc = r - 1 - i;  // empty slots left in column j after this one
    // The rest of the row holds between kr and 9 * kr pieces, so this slot needs
    // rowNeed - rowSum - 9 * kr <= d <= rowNeed - rowSum - kr; the same for the column.
    int lo = max({1, rowNeed[i] - rowSum[i] - 9 * kr, colNeed[j] - colSum[j] - 9 * kc});
    int hi = min({9, rowNeed[i] - rowSum[i] - kr, colNeed[j] - colSum[j] - kc});
    int total = 0;
    for (int d = lo; d <= hi; d++) {
        rowSum[i] += d;
        colSum[j] += d;  // viz: place
        total += fill(cell + 1);
        rowSum[i] -= d;
        colSum[j] -= d;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> r >> c;
    rowNeed.assign(r, 0);
    colNeed.assign(c, 0);
    for (auto& x : rowNeed) cin >> x;
    for (auto& x : colNeed) cin >> x;
    rowSum.assign(r, 0);
    colSum.assign(c, 0);
    cout << fill(0) << '\n';
    return 0;
}

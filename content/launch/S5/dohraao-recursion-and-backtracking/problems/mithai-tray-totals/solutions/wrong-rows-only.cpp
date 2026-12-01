#include <bits/stdc++.h>
using namespace std;

int r, c;
vector<int> rowNeed, rowSum;
vector<int> colNeed;

// Wrong: bounds every slot by its row only and never looks at the column totals,
// so it counts every tray whose rows are right, whatever its columns add up to.
int fill(int cell) {
    if (cell == r * c) return 1;
    int i = cell / c, j = cell % c;
    int kr = c - 1 - j;
    int lo = max(1, rowNeed[i] - rowSum[i] - 9 * kr);
    int hi = min(9, rowNeed[i] - rowSum[i] - kr);
    int total = 0;
    for (int d = lo; d <= hi; d++) {
        rowSum[i] += d;
        total += fill(cell + 1);
        rowSum[i] -= d;
    }
    return total;
}

int main() {
    cin >> r >> c;
    rowNeed.assign(r, 0);
    colNeed.assign(c, 0);
    for (auto& x : rowNeed) cin >> x;
    for (auto& x : colNeed) cin >> x;
    rowSum.assign(r, 0);
    cout << fill(0) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int r, c;
vector<int> rowNeed, colNeed, rowSum, colSum;

// Too slow: tries all 9 digits in every slot and checks a row only when the row is
// full, and a column only when its last slot is filled. It is correct, but the rows
// above the last one are never checked against their columns early, so on 5 x 5
// trays it builds hundreds of millions of partial trays.
int fill(int cell) {
    if (cell == r * c) return 1;
    int i = cell / c, j = cell % c;
    int total = 0;
    for (int d = 1; d <= 9; d++) {
        rowSum[i] += d;
        colSum[j] += d;
        bool ok = true;
        if (j == c - 1 && rowSum[i] != rowNeed[i]) ok = false;
        if (i == r - 1 && colSum[j] != colNeed[j]) ok = false;
        if (ok) total += fill(cell + 1);
        rowSum[i] -= d;
        colSum[j] -= d;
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
    colSum.assign(c, 0);
    cout << fill(0) << '\n';
    return 0;
}

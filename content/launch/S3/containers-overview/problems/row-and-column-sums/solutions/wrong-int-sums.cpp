#include <bits/stdc++.h>
using namespace std;

// Bug: the sums are int. 3 cells of 10^9 already pass 2147483647, so a sum overflows
// and wraps around to a wrong (often negative) value.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> grid(r, vector<int>(c));
    for (auto& row : grid)
        for (auto& cell : row) cin >> cell;
    vector<int> rowSum(r, 0), colSum(c, 0);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            rowSum[i] += grid[i][j];
            colSum[j] += grid[i][j];
        }
    for (int i = 0; i < r; i++) cout << (i ? " " : "") << rowSum[i];
    cout << '\n';
    for (int j = 0; j < c; j++) cout << (j ? " " : "") << colSum[j];
    cout << '\n';
    return 0;
}

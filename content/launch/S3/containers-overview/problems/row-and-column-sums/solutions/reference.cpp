#include <bits/stdc++.h>
using namespace std;

// grid is a vector of r rows, each a vector<long long> of c cells. A sum of up to 8 * 10^4 cells of
// size 10^9 needs 64 bits, so the sums are long long too.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;                                         // rows first, then columns
    vector<vector<long long>> grid(r, vector<long long>(c));
    for (auto& row : grid)
        for (auto& cell : row) cin >> cell;                // viz: grid
    vector<long long> rowSum(r, 0), colSum(c, 0);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            rowSum[i] += grid[i][j];
            colSum[j] += grid[i][j];                       // viz: add
        }
    }
    string out;
    for (int i = 0; i < r; i++) out += (i ? " " : "") + to_string(rowSum[i]);
    out += '\n';
    for (int j = 0; j < c; j++) out += (j ? " " : "") + to_string(colSum[j]);
    out += '\n';                                           // viz: answer
    cout << out;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& x : row) cin >> x;
    // Staircase from the bottom-left corner. Rows fall to the right, columns fall downwards.
    int i = n - 1, j = 0;
    int count = 0;  // at most n * m = 2 * 10^5, so int is enough
    while (i >= 0 && j < m) {
        if (g[i][j] < 0) {
            // g[i][j] is negative, so is everything to its right in row i.
            count += m - j;  // viz: neg
            i--;
        } else {
            // g[i][j] >= 0, so is everything above it in column j: no negatives left there.
            j++;  // viz: move
        }
    }
    cout << count << "\n";
    return 0;
}

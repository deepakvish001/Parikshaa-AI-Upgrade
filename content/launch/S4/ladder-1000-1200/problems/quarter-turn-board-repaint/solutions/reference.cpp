#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> g(n);
    for (auto &row : g) cin >> row;
    // A quarter turn sends (i, j) to (j, n - 1 - i): the squares fall into groups of 4.
    // Repaint the minority of each group. Each group is counted from all 4 of its squares.
    long long total = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            int ones = (g[i][j] == '1') + (g[j][n - 1 - i] == '1') +
                       (g[n - 1 - i][n - 1 - j] == '1') + (g[n - 1 - j][i] == '1');
            total += min(ones, 4 - ones);  // viz: cell
        }
    cout << total / 4 << "\n";
    return 0;
}

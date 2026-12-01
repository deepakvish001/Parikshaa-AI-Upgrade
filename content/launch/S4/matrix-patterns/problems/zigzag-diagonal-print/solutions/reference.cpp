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
    string out;
    // Diagonal d holds the cells with i + j = d, for d = 0 .. n + m - 2.
    for (int d = 0; d <= n + m - 2; d++) {
        vector<int> line;
        if (d % 2 == 0) {
            // Up-right: start at the lowest cell of the diagonal, then row - 1, column + 1.
            int i = min(d, n - 1);
            int j = d - i;  // viz: up
            while (i >= 0 && j < m) {
                line.push_back(g[i][j]);
                i--;
                j++;
            }
        } else {
            // Down-left: start at the rightmost cell of the diagonal, then row + 1, column - 1.
            int j = min(d, m - 1);
            int i = d - j;  // viz: down
            while (i < n && j >= 0) {
                line.push_back(g[i][j]);
                i++;
                j--;
            }
        }
        for (size_t t = 0; t < line.size(); t++) {
            if (t) out += ' ';
            out += to_string(line[t]);
        }
        out += '\n';  // viz: done
    }
    cout << out;
    return 0;
}

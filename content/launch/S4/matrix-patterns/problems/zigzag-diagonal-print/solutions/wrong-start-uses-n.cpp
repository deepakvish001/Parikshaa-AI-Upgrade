#include <bits/stdc++.h>
using namespace std;

// Mistake: the down-left start uses the number of ROWS to cap the column: j = min(d, n - 1)
// instead of min(d, m - 1). On a square grid it is right. With more rows than columns the
// column runs past the end of the row (out of range, undefined behaviour); with fewer rows the
// walk starts too far left and drops cells.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& x : row) cin >> x;
    string out;
    for (int d = 0; d <= n + m - 2; d++) {
        bool first = true;
        if (d % 2 == 0) {
            int i = min(d, n - 1), j = d - i;
            for (; i >= 0 && j < m; i--, j++) {
                if (!first) out += ' ';
                out += to_string(g[i][j]);
                first = false;
            }
        } else {
            int j = min(d, n - 1), i = d - j;
            for (; i < n && j >= 0; i++, j--) {
                if (!first) out += ' ';
                out += to_string(g[i][j]);
                first = false;
            }
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

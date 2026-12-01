#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> a(n, vector<long long>(m));
    for (auto& r : a)
        for (auto& v : r) cin >> v;
    // Answer 2 questions first, before any cell changes: does row 0 / column 0 hold an original 0?
    bool row0 = false, col0 = false;
    for (int j = 0; j < m; j++)
        if (a[0][j] == 0) row0 = true;
    for (int i = 0; i < n; i++)
        if (a[i][0] == 0) col0 = true;  // viz: flags
    // Use row 0 and column 0 as the notebook: an original 0 at (i, j) marks a[i][0] and a[0][j].
    for (int i = 1; i < n; i++)
        for (int j = 1; j < m; j++)
            if (a[i][j] == 0) {
                a[i][0] = 0;
                a[0][j] = 0;  // viz: mark
            }
    // Clear the marked rows and columns, but leave row 0 and column 0 for last: they hold the marks.
    for (int i = 1; i < n; i++)
        if (a[i][0] == 0) {
            fill(a[i].begin(), a[i].end(), 0);  // viz: row
        }
    for (int j = 1; j < m; j++)
        if (a[0][j] == 0) {  // viz: col
            for (int i = 1; i < n; i++) a[i][j] = 0;
        }
    if (row0) {
        fill(a[0].begin(), a[0].end(), 0);  // viz: top
    }
    if (col0) {  // viz: left
        for (int i = 0; i < n; i++) a[i][0] = 0;
    }
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j) out += ' ';
            out += to_string(a[i][j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

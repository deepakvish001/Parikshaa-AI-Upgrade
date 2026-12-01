#include <bits/stdc++.h>
using namespace std;

// Bug: starts the staircase at the top-left corner and walks down. Going down, the rows get
// more expensive, so the count of a row can shrink, but j only ever moves right. Every row
// below gets credit for cells that were cheap only in the rows above.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& v : row) cin >> v;
    string out;
    while (q--) {
        int x;
        cin >> x;
        int j = 0, c = 0;
        for (int i = 0; i < n; i++) {
            while (j < m && g[i][j] <= x) j++;
            c += j;
        }
        out += to_string(c);
        out += '\n';
    }
    cout << out;
    return 0;
}

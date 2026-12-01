#include <bits/stdc++.h>
using namespace std;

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
        // Staircase from the bottom-left corner. In row i the cells g[i][0..j-1] are <= x.
        // Going up a row, the rows only get cheaper, so j never moves back to the left.
        int j = 0;
        int c = 0;   // at most n * m = 250000 cells: an int is enough
        for (int i = n - 1; i >= 0; i--) {
            while (j < m && g[i][j] <= x) j++;
            c += j;   // viz: row
        }
        out += to_string(c);   // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Bug: handles the pebbles from the TOP row down. A pebble slides while the cell below
// is empty, but the pebble under it has not fallen yet, so it stops too early and a gap
// stays: in column 1 of sample 1 (* . * .) the top pebble stops on row 2 and the other
// one falls to row 4, instead of rows 3 and 4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (auto& row : g) cin >> row;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++)
            if (g[r][c] == '*') {
                int k = r;
                while (k + 1 < n && g[k + 1][c] == '.') k++;
                g[r][c] = '.';
                g[k][c] = '*';
            }
    string out;
    for (auto& row : g) out += row + "\n";
    cout << out;
    return 0;
}

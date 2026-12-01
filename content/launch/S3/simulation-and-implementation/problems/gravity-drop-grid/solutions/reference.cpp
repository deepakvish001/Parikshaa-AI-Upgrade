#include <bits/stdc++.h>
using namespace std;

// Each column on its own, from the bottom up: land is the lowest row the next pebble
// can reach. A peg moves land just above itself; a pebble drops to land, and land rises.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (auto& row : g) cin >> row;
    auto settle = [&](int c) {
        int land = n - 1;
        for (int r = n - 1; r >= 0; r--) {
            if (g[r][c] == '#') {
                land = r - 1;                                                  // viz: peg
            } else if (g[r][c] == '*') {
                g[r][c] = '.';
                g[land][c] = '*';
                land--;                                                        // viz: fall
            }
        }
    };
    for (int c = 0; c < m; c++) settle(c);
    string out;
    out.reserve((size_t)n * (m + 1));
    for (auto& row : g) {
        out += row;
        out += '\n';
    }
    cout << out;
    return 0;
}

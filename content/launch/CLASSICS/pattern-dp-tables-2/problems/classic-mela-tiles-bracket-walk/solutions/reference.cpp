#include <bits/stdc++.h>
using namespace std;

// Return true if some right/down path is balanced.
bool balancedPath(const vector<string>& grid) {
    int m = grid.size(), n = grid[0].size();
    vector<bitset<256>> reach(n);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            bitset<256> before = reach[j];
            if (j) before |= reach[j - 1];
            if (i == 0 && j == 0) before[0] = 1;
            reach[j] = grid[i][j] == '(' ? before << 1 : before >> 1;  // viz: stall
        }
    }
    return reach[n - 1][0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int m, n;
        cin >> m >> n;
        vector<string> grid(m);
        for (auto& row : grid) cin >> row;
        cout << (balancedPath(grid) ? "YES" : "NO") << '\n';
    }
    return 0;
}

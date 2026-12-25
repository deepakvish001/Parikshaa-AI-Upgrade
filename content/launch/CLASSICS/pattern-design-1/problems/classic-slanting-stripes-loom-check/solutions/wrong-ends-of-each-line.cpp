#include <bits/stdc++.h>
using namespace std;

// grid has r rows of c colours. Return true or false.
bool isStriped(int r, int c, const vector<vector<int>>& grid) {
    for (int d = -(r - 1); d < c; d++) {
        int i = max(0, -d), j = max(0, d);
        int len = min(r - i, c - j);
        if (grid[i][j] != grid[i + len - 1][j + len - 1]) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> grid(r, vector<int>(c));
    for (auto& row : grid)
        for (int& x : row) cin >> x;
    cout << (isStriped(r, c, grid) ? "YES" : "NO") << '\n';
    return 0;
}

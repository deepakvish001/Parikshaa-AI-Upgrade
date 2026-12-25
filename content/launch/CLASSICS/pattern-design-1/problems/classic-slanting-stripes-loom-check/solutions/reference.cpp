#include <bits/stdc++.h>
using namespace std;

// grid has r rows of c colours. Return true or false.
bool isStriped(int r, int c, const vector<vector<int>>& grid) {
    for (int i = 1; i < r; i++) {
        for (int j = 1; j < c; j++) {
            bool same = grid[i][j] == grid[i - 1][j - 1];  // viz: look
            if (!same) return false;
        }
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

#include <bits/stdc++.h>
using namespace std;

static int walk(const vector<vector<int>>& g, vector<vector<int>>& memo, int x, int y) {
    if (memo[x][y]) return memo[x][y];
    static const int dx[4] = {-1, 1, 0, 0}, dy[4] = {0, 0, -1, 1};
    int best = 1;
    for (int k = 0; k < 4; k++) {
        int p = x + dx[k], q = y + dy[k];
        if (p >= 0 && p < (int)g.size() && q >= 0 && q < (int)g[0].size() && g[p][q] > g[x][y]) {
            int now = 1 + walk(g, memo, p, q);
            if (now > best) best = now;
        }
    }
    memo[x][y] = best;  // viz: done
    return best;
}

// Return the largest number of plots in one walk.
int longestClimb(const vector<vector<int>>& grid) {
    int rows = grid.size(), cols = grid[0].size();
    vector<vector<int>> memo(rows, vector<int>(cols, 0));
    int answer = 0;
    for (int x = 0; x < rows; x++)
        for (int y = 0; y < cols; y++) {
            int now = walk(grid, memo, x, y);
            if (now > answer) answer = now;
        }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> grid(r, vector<int>(c));
    for (auto& row : grid)
        for (int& v : row) cin >> v;
    cout << longestClimb(grid) << '\n';
    return 0;
}

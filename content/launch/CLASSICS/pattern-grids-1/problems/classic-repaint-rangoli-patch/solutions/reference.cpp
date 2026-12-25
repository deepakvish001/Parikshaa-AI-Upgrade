#include <bits/stdc++.h>
using namespace std;

// Change the patch of (row, col) to colour and return the grid.
vector<vector<int>> repaint(vector<vector<int>> grid, int row, int col, int colour) {
    int old = grid[row][col];
    if (old == colour) return grid;
    int rows = grid.size(), cols = grid[0].size();
    grid[row][col] = colour;
    vector<pair<int, int>> todo = {{row, col}};
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (!todo.empty()) {
        auto [r, c] = todo.back();  // viz: take
        todo.pop_back();
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == old) {
                grid[nr][nc] = colour;
                todo.push_back({nr, nc});
            }
        }
    }
    return grid;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols;
    cin >> rows >> cols;
    vector<vector<int>> grid(rows, vector<int>(cols));
    for (auto& line : grid)
        for (int& v : line) cin >> v;
    int row, col, colour;
    cin >> row >> col >> colour;
    for (const auto& line : repaint(grid, row, col, colour)) {
        for (int j = 0; j < cols; j++) cout << (j ? " " : "") << line[j];
        cout << '\n';
    }
    return 0;
}

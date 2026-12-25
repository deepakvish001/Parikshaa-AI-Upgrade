#include <bits/stdc++.h>
using namespace std;

int fewestMoves(const vector<string>& grid, const vector<int>& gears) {
    int rows = grid.size(), cols = grid[0].size(), k = gears.size();
    vector<char> seen((size_t)rows * cols * k, 0);
    vector<int> frontier;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (grid[r][c] == 'S') frontier.push_back(r * cols + c);
    seen[(size_t)frontier[0] * k] = 1;
    int moves = 0;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (!frontier.empty()) {
        int step = gears[moves % k];
        moves++;  // viz: round
        int phase = moves % k;
        vector<int> found;
        for (int cell : frontier) {
            for (int d = 0; d < 4; d++) {
                int r = cell / cols, c = cell % cols;
                bool ok = true;
                for (int s = 0; s < step && ok; s++) {
                    r += dr[d];
                    c += dc[d];
                    ok = r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] != '#';
                    if (ok && grid[r][c] == 'T') return moves;
                }
                if (!ok) continue;
                if (grid[r][c] == 'T') return moves;
                int to = r * cols + c;
                if (!seen[(size_t)to * k + phase]) {
                    seen[(size_t)to * k + phase] = 1;
                    found.push_back(to);
                }
            }
        }
        frontier = found;
    }
    return -1;
}

int main() {
    int rows, cols, k;
    cin >> rows >> cols >> k;
    vector<int> gears(k);
    for (int& g : gears) cin >> g;
    vector<string> grid(rows);
    for (auto& row : grid) cin >> row;
    cout << fewestMoves(grid, gears) << '\n';
    return 0;
}

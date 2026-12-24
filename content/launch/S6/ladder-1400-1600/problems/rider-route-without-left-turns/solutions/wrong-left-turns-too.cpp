#include <bits/stdc++.h>
using namespace std;

int fewestMoves(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size();
    const int dr[4] = {-1, 0, 1, 0}, dc[4] = {0, 1, 0, -1};
    vector<int> moves(4 * r * c, -1), q;
    auto go = [&](int cell, int d, int made) {
        int a = cell / c + dr[d], b = cell % c + dc[d];
        if (a < 0 || b < 0 || a >= r || b >= c || grid[a][b] == '#') return;
        int key = (a * c + b) * 4 + d;
        if (moves[key] >= 0) return;
        moves[key] = made;
        q.push_back(key);  // viz: push
    };
    for (int cell = 0; cell < r * c; cell++)
        if (grid[cell / c][cell % c] == 'S')
            for (int d = 0; d < 4; d++) go(cell, d, 1);
    for (size_t i = 0; i < q.size(); i++) {
        int key = q[i], cell = key / 4, d = key % 4;
        if (grid[cell / c][cell % c] == 'D') return moves[key];
        go(cell, d, moves[key] + 1);
        go(cell, (d + 1) % 4, moves[key] + 1);
        go(cell, (d + 3) % 4, moves[key] + 1);
    }
    return -1;
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cout << fewestMoves(grid) << '\n';
    return 0;
}

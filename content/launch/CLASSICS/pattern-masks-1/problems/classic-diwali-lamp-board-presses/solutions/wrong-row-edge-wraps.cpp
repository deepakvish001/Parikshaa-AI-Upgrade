#include <bits/stdc++.h>
using namespace std;

// grid holds r strings of 0 and 1. Return the fewest presses, or -1.
int fewestPresses(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size(), n = r * c;
    int start = 0;
    vector<int> effect(1 << n, 0);
    for (int cell = 0; cell < n; cell++) {
        int y = cell / c, x = cell % c;
        if (grid[y][x] == '1') start |= 1 << cell;
        int flip = 1 << cell;
        if (y > 0) flip |= 1 << (cell - c);
        if (y < r - 1) flip |= 1 << (cell + c);
        if (cell > 0) flip |= 1 << (cell - 1);
        if (cell < n - 1) flip |= 1 << (cell + 1);
        for (int s = 0; s < (1 << cell); s++) effect[s | (1 << cell)] = effect[s] ^ flip;  // viz: cell
    }
    int best = -1;
    for (int s = 0; s < (1 << n); s++) {
        if (effect[s] == start) {
            int used = __builtin_popcount(s);
            if (best < 0 || used < best) best = used;
        }
    }
    return best;
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cout << fewestPresses(grid) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

pair<int, int> maroonedPatches(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size();
    vector<char> seen(r * c, 0);
    int patches = 0, biggest = 0;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int s = 0; s < r * c; s++) {
        if (grid[s / c][s % c] != '.' || seen[s]) continue;
        seen[s] = 1;
        vector<int> todo = {s};
        int size = 0;
        bool edge = false;
        while (!todo.empty()) {
            int a = todo.back() / c, b = todo.back() % c;
            todo.pop_back();
            size++;  // viz: take
            if (a == 0 || b == 0 || a == r - 1 || b == c - 1) edge = true;
            for (int d = 0; d < 4; d++) {
                int x = a + dr[d], y = b + dc[d];
                if (x < 0 || y < 0 || x >= r || y >= c || grid[x][y] != '.' || seen[x * c + y]) continue;
                seen[x * c + y] = 1;
                todo.push_back(x * c + y);
            }
        }
        if (!edge) {
            patches++;
            if (size > biggest) biggest = size;
        }
    }
    return {patches, biggest};
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    auto [patches, biggest] = maroonedPatches(grid);
    cout << patches << ' ' << biggest << '\n';
    return 0;
}

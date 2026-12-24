#include <bits/stdc++.h>
using namespace std;

pair<int, int> towerClusters(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size();
    vector<char> seen(r * c, 0);
    int clusters = 0, biggest = 0;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int start = 0; start < r * c; start++) {
        if (seen[start] || grid[start / c][start % c] != '#') continue;
        clusters++;
        seen[start] = 1;
        vector<int> stack = {start};
        int size = 0;
        while (!stack.empty()) {
            int cell = stack.back();
            stack.pop_back();
            size++;  // viz: take
            for (int d = 0; d < 4; d++) {
                int a = cell / c + dr[d], b = cell % c + dc[d];
                if (a >= 0 && a < r && b >= 0 && b < c && grid[a][b] == '#' && !seen[a * c + b]) {
                    seen[a * c + b] = 1;
                    stack.push_back(a * c + b);
                }
            }
        }
        if (size > biggest) biggest = size;
    }
    return {clusters, biggest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    auto [clusters, biggest] = towerClusters(grid);
    cout << clusters << ' ' << biggest << '\n';
    return 0;
}

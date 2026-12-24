#include <bits/stdc++.h>
using namespace std;

int fewestPlanks(const vector<string>& grid, int reach) {
    int r = grid.size(), c = grid[0].size();
    const int big = 1000000000, dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    vector<int> best(r * c, big), now = {0};
    best[0] = 0;
    for (int planks = 0; !now.empty(); planks++) {
        vector<int> later;
        for (size_t h = 0; h < now.size(); h++) {
            int cell = now[h];
            if (best[cell] < planks) continue;
            int i = cell / c, j = cell % c;  // viz: open
            for (int k = 0; k < 4; k++) {
                for (int d = 1; d <= reach; d++) {
                    int x = i + dr[k] * d, y = j + dc[k] * d;
                    if (x < 0 || x >= r || y < 0 || y >= c) break;
                    int cost = planks + (d > 1);
                    if (grid[x][y] == '.' && cost < best[x * c + y]) {
                        best[x * c + y] = cost;
                        (d == 1 ? now : later).push_back(x * c + y);
                    }
                    if (grid[x][y] == '.') break;
                }
            }
        }
        now = later;
    }
    return best[r * c - 1] < big ? best[r * c - 1] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, reach;
    cin >> r >> c >> reach;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cout << fewestPlanks(grid, reach) << '\n';
    return 0;
}

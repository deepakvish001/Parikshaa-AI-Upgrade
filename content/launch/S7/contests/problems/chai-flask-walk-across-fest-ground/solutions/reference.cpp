#include <bits/stdc++.h>
using namespace std;

int bestHeat(const vector<vector<int>>& grid, int s, int h) {
    int cols = grid[0].size();
    vector<long long> keep(cols, 0), used(cols, 0);
    keep[0] = s;
    for (const auto& row : grid) {
        long long a = 0, b = 0;
        for (int j = 0; j < cols; j++) {
            long long d = row[j];
            long long x = std::max(keep[j], a);
            long long y = std::max(used[j], b);
            a = (x > 0 && x + d > 0) ? std::min<long long>(h, x + d) : 0;
            b = (y > 0 && y + d > 0) ? std::min<long long>(h, y + d) : 0;
            b = std::max(b, x);
            keep[j] = a, used[j] = b;  // viz: cell
        }
    }
    long long best = std::max(keep[cols - 1], used[cols - 1]);
    return best > 0 ? (int)best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, s, h;
    cin >> r >> c >> s >> h;
    vector<vector<int>> grid(r, vector<int>(c));
    for (auto& row : grid)
        for (int& x : row) cin >> x;
    cout << bestHeat(grid, s, h) << '\n';
    return 0;
}

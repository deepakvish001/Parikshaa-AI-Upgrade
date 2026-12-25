#include <bits/stdc++.h>
using namespace std;

// grid: the market rows, speed: the speeds of A, B, C. Return {minutes, row, column} or {-1}.
vector<int> meetSpot(const vector<string>& grid, const vector<int>& speed) {
    int rows = grid.size(), cols = grid[0].size(), total = rows * cols;
    string flat;
    for (const string& row : grid) flat += row;
    vector<vector<int>> dist(3, vector<int>(total, -1));
    for (int k = 0; k < 3; k++) {
        vector<int>& d = dist[k];
        int start = flat.find((char)('A' + k));
        d[start] = 0;
        vector<int> queue_{start};
        for (size_t h = 0; h < queue_.size(); h++) {
            int x = queue_[h], r = x / cols, c = x % cols;
            int next_[4] = {r > 0 ? x - cols : -1, r < rows - 1 ? x + cols : -1, c > 0 ? x - 1 : -1, c < cols - 1 ? x + 1 : -1};
            for (int y : next_) {
                if (y >= 0 && d[y] < 0 && flat[y] != '#' && (speed[k] == 1 || flat[y] != '-')) {
                    d[y] = d[x] + 1;
                    queue_.push_back(y);
                }
            }
        }
    }
    int bt = -1, bs = 0, bi = 0;
    for (int i = 0; i < total; i++) {
        int minutes = 0, sum = 0;  // viz: cell
        bool all = true;
        for (int k = 0; k < 3; k++) {
            if (dist[k][i] < 0) all = false;
            else {
                minutes = max(minutes, (dist[k][i] + speed[k] - 1) / speed[k]);
                sum += dist[k][i];
            }
        }
        if (all && (bt < 0 || minutes < bt || (minutes == bt && sum < bs))) {
            bt = minutes, bs = sum, bi = i;  // viz: better
        }
    }
    if (bt < 0) return {-1};
    return {bt, bi / cols + 1, bi % cols + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols;
    cin >> rows >> cols;
    vector<int> speed(3);
    for (int& x : speed) cin >> x;
    vector<string> grid(rows);
    for (auto& row : grid) cin >> row;
    vector<int> answer = meetSpot(grid, speed);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

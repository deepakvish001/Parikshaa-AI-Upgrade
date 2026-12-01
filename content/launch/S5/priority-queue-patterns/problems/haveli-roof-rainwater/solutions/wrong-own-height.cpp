#include <bits/stdc++.h>
using namespace std;

// WRONG: after filling a tile with water it pushes the tile with its own (low) height, not with the
// water level, so its neighbours are measured against a wall that is too low.
// Water leaves the roof only over the edge. Start from every edge tile and grow inwards, always from
// the LOWEST wall level reached so far (a min-heap of (level, row, col)). When a new tile is lower than
// that level, water stands on it up to the level; otherwise the tile itself becomes part of the wall.
// Returns {total water, number of tiles that hold water}.
pair<long long, long long> trappedWater(const vector<vector<int>>& h) {
    int rows = h.size(), cols = h[0].size();
    vector<vector<char>> seen(rows, vector<char>(cols, 0));
    typedef tuple<int, int, int> T;
    priority_queue<T, vector<T>, greater<T>> heap;
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            if (i == 0 || j == 0 || i == rows - 1 || j == cols - 1) {
                heap.push({h[i][j], i, j});
                seen[i][j] = 1;
            }
    long long water = 0, wet = 0;
    const int di[4] = {-1, 1, 0, 0}, dj[4] = {0, 0, -1, 1};
    while (!heap.empty()) {
        auto [level, i, j] = heap.top();
        heap.pop();
        for (int d = 0; d < 4; d++) {
            int x = i + di[d], y = j + dj[d];
            if (x < 0 || y < 0 || x >= rows || y >= cols || seen[x][y]) continue;
            seen[x][y] = 1;
            if (h[x][y] < level) {
                water += level - h[x][y];
                wet++;
                heap.push({h[x][y], x, y});  // WRONG: the water level is forgotten
            } else {
                heap.push({h[x][y], x, y});
            }
        }
    }
    return {water, wet};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int rows, cols;
        cin >> rows >> cols;
        vector<vector<int>> h(rows, vector<int>(cols));
        for (auto& row : h)
            for (auto& v : row) cin >> v;
        auto r = trappedWater(h);
        out += to_string(r.first) + " " + to_string(r.second) + "\n";
    }
    cout << out;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int leaveTime(const vector<string>& grid, int k) {
    int r = grid.size(), c = grid[0].size();
    string flat;
    for (auto& row : grid) flat += row;
    vector<vector<int>> dist;
    for (char letter : string("ABG")) {
        vector<int> d(r * c, -1), q;
        int start = flat.find(letter);
        d[start] = 0;
        q.push_back(start);
        for (size_t i = 0; i < q.size(); i++) {
            int cell = q[i], a = cell / c, b = cell % c;
            const int xs[4] = {a + 1, a - 1, a, a}, ys[4] = {b, b, b + 1, b - 1};
            for (int t = 0; t < 4; t++) {
                int x = xs[t], y = ys[t];
                if (x < 0 || y < 0 || x >= r || y >= c || flat[x * c + y] == '#' || d[x * c + y] >= 0) continue;
                d[x * c + y] = d[cell] + 1;
                q.push_back(x * c + y);
            }
        }
        dist.push_back(d);  // viz: search
    }
    int best = -1;
    for (int cell = 0; cell < r * c; cell++) {
        int a = dist[0][cell], b = dist[1][cell], g = dist[2][cell];
        if (a < 0 || b < 0 || g != 0) continue;
        int total = k * max(a, b) + g;
        if (best < 0 || total < best) best = total;  // viz: better
    }
    return best;
}

int main() {
    int r, c, k;
    cin >> r >> c >> k;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cout << leaveTime(grid, k) << '\n';
    return 0;
}

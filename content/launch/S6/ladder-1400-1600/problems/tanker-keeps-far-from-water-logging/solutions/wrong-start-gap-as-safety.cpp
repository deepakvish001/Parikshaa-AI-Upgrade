#include <bits/stdc++.h>
using namespace std;

pair<int, int> safestRoute(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size();
    vector<int> gap(r * c, -1), queue;
    for (int i = 0; i < r * c; i++)
        if (grid[i / c][i % c] == 'W') {
            gap[i] = 0;
            queue.push_back(i);
        }
    auto around = [&](int cell, auto&& visit) {
        if (cell >= c) visit(cell - c);
        if (cell + c < r * c) visit(cell + c);
        if (cell % c > 0) visit(cell - 1);
        if (cell % c + 1 < c) visit(cell + 1);
    };
    for (size_t i = 0; i < queue.size(); i++) {
        int cell = queue[i];
        around(cell, [&](int to) {
            if (gap[to] < 0) {
                gap[to] = gap[cell] + 1;
                queue.push_back(to);
            }
        });
    }
    auto walk = [&](int k) {
        if (gap[0] < k) return -1;
        vector<int> moves(r * c, -1), todo = {0};
        moves[0] = 0;
        for (size_t i = 0; i < todo.size(); i++) {
            int cell = todo[i];
            around(cell, [&](int to) {
                if (moves[to] < 0 && gap[to] >= k) {
                    moves[to] = moves[cell] + 1;
                    todo.push_back(to);
                }
            });
        }
        return moves[r * c - 1];
    };
    int low = 1, high = min(gap[0], gap[r * c - 1]), safety = -1, length = -1;
    if (walk(1) >= 0) return {high, walk(1)};
    while (low <= high) {
        int mid = (low + high) / 2;
        int got = walk(mid);  // viz: try
        if (got >= 0) {
            safety = mid, length = got, low = mid + 1;  // viz: up
        } else {
            high = mid - 1;
        }
    }
    return {safety, length};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    auto [safety, moves] = safestRoute(grid);
    cout << safety << ' ' << moves << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Return the fewest knight moves from (0, 0) to (x, y).
int fewestKnightMoves(int x, int y) {
    x = abs(x);
    y = abs(y);
    int side = max(x, y) + 5;
    vector<vector<int>> moves(side, vector<int>(side, -1));
    moves[2][2] = 0;
    vector<pair<int, int>> order = {{2, 2}};
    const int p[8] = {2, 1, 2, -1, 1, -2, -1, -2};
    const int q[8] = {1, 2, -1, 2, -2, 1, -2, -1};
    for (size_t head = 0; head < order.size(); head++) {
        auto [i, j] = order[head];
        if (i == x + 2 && j == y + 2) break;
        for (int k = 0; k < 8; k++) {
            int a = i + p[k], b = j + q[k];
            if (a >= 0 && a < side && b >= 0 && b < side && moves[a][b] == -1) {
                moves[a][b] = moves[i][j] + 1;  // viz: reach
                order.push_back({a, b});
            }
        }
    }
    return moves[x + 2][y + 2];
}

int main() {
    int x, y;
    cin >> x >> y;
    cout << fewestKnightMoves(x, y) << '\n';
    return 0;
}

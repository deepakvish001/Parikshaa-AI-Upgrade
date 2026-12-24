#include <bits/stdc++.h>
using namespace std;

int fewestMoves(const vector<string>& grid, int K) {
    int R = grid.size(), C = grid[0].size(), W = C + 2, layers = K + 1;
    string flat(W, '#');
    for (const string& row : grid) flat += "#" + row + "#";
    flat += string(W, '#');
    int step[4] = {-W, 1, W, -1};
    vector<char> seen(flat.size() * 4 * layers, 0);
    int start = flat.find('S');
    vector<array<int, 3>> frontier;
    for (int d = 0; d < 4; d++) frontier.push_back({start, d, 0});
    int moves = 0;
    bool first = true;
    while (!frontier.empty()) {
        vector<array<int, 3>> nxt;
        for (auto [cell, d, used] : frontier) {
            for (int turn = 0; turn < 3; turn++) {
                if (first && turn > 0) break;
                if (turn == 2 && used >= K) break;
                int nd = turn == 0 ? d : turn == 1 ? (d + 1) % 4 : (d + 3) % 4;
                int nu = used + (turn == 2);
                int to = cell + step[nd];
                if (flat[to] == '#') continue;
                if (flat[to] == 'T') return moves + 1;
                int key = (to * 4 + nd) * layers + nu;
                if (!seen[key]) {
                    seen[key] = 1;
                    nxt.push_back({to, nd, nu});
                }
            }
        }
        frontier = nxt;
        first = false;
        moves++;  // viz: layer
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C, K;
    cin >> R >> C >> K;
    vector<string> grid(R);
    for (auto& row : grid) cin >> row;
    cout << fewestMoves(grid, K) << '\n';
    return 0;
}

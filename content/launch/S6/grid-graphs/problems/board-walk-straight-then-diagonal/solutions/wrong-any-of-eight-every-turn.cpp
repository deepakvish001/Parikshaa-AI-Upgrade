#include <bits/stdc++.h>
using namespace std;

// board holds n strings of . # S E. Return the fewest moves, or -1.
int fewestMoves(const vector<string>& board) {
    int n = board.size(), m = board[0].size();
    string cells;
    for (const string& row : board) cells += row;
    const int dr[2][4] = {{1, -1, 0, 0}, {1, 1, -1, -1}};
    const int dc[2][4] = {{0, 0, 1, -1}, {1, -1, 1, -1}};
    vector<int> dist(2 * n * m, -1), line_ = {2 * (int)cells.find('S')};
    dist[line_[0]] = 0;
    for (size_t head = 0; head < line_.size(); head++) {
        int state = line_[head], v = state / 2, parity = state % 2;
        for (int e = 0; e < 8; e++) {
            int d = e % 4;
            int a = v / m + dr[e / 4][d], b = v % m + dc[e / 4][d];
            if (a < 0 || a >= n || b < 0 || b >= m || cells[a * m + b] == '#') continue;
            int nxt = 2 * (a * m + b) + 1 - parity;
            if (dist[nxt] >= 0) continue;
            dist[nxt] = dist[state] + 1;  // viz: move
            if (cells[a * m + b] == 'E') return dist[nxt];
            line_.push_back(nxt);
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> board(n);
    for (auto& row : board) cin >> row;
    cout << fewestMoves(board) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// board holds the rows. Return the fewest moves from S to T, or -1.
int fewestMoves(const vector<string>& board) {
    int r = board.size(), c = board[0].size();
    string grid;
    for (const string& row : board) grid += row;
    const int di[3][8] = {{1, -1, 0, 0}, {1, 1, -1, -1}, {2, 2, -2, -2, 1, 1, -1, -1}};
    const int dj[3][8] = {{0, 0, 1, -1}, {1, -1, 1, -1}, {1, -1, 1, -1, 2, -2, 2, -2}};
    const int cnt[3] = {4, 4, 8};
    vector<int> d(3 * r * c, -1);
    int start = 3 * grid.find('S');
    d[start] = 0;
    vector<int> order = {start};
    for (size_t head = 0; head < order.size(); head++) {
        int state = order[head], cell = state / 3, style = state % 3;
        if (grid[cell] == 'T') return d[state];
        for (int k = 0; k < cnt[style]; k++) {
            int x = cell / c + di[style][k], y = cell % c + dj[style][k];
            if (x < 0 || x >= r || y < 0 || y >= c || grid[x * c + y] == '#') continue;
            char mark = grid[x * c + y];
            int now = mark == 'W' ? 0 : mark == 'D' ? 1 : mark == 'H' ? 2 : style;
            int nxt = 3 * (x * c + y) + now;
            int base = 3 * (x * c + y);
            if (d[base] < 0 && d[base + 1] < 0 && d[base + 2] < 0) {
                d[nxt] = d[state] + 1;  // viz: move
                order.push_back(nxt);
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> board(r);
    for (auto& row : board) cin >> row;
    cout << fewestMoves(board) << '\n';
    return 0;
}

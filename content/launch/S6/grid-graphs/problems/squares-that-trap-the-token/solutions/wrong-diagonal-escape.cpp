#include <bits/stdc++.h>
using namespace std;

// board holds n strings of . and #. Return the number of trap squares.
int trappedSquares(const vector<string>& board) {
    int n = board.size(), m = board[0].size();
    vector<char> open(n * m);
    vector<int> todo;
    for (int v = 0; v < n * m; v++) {
        int r = v / m, c = v % m;
        open[v] = board[r][c] == '.';
        if (open[v] && (r == 0 || r == n - 1 || c == 0 || c == m - 1)) {
            open[v] = 0;
            todo.push_back(v);
        }
    }
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (!todo.empty()) {
        int v = todo.back();
        todo.pop_back();  // viz: reach
        const int ar[8] = {1, -1, 0, 0, 1, 1, -1, -1}, ac[8] = {0, 0, 1, -1, 1, -1, 1, -1};
        for (int d = 0; d < 8; d++) {
            int a = v / m + ar[d], b = v % m + ac[d];
            if (a >= 0 && a < n && b >= 0 && b < m && open[a * m + b]) {
                open[a * m + b] = 0;
                todo.push_back(a * m + b);
            }
        }
    }
    int traps = 0;
    for (char left : open) traps += left;
    return traps;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> board(n);
    for (auto& row : board) cin >> row;
    cout << trappedSquares(board) << '\n';
    return 0;
}

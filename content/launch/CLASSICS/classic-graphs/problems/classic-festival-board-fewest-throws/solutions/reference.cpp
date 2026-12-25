#include <bits/stdc++.h>
using namespace std;

// board[r][c], row 0 is the top. Return the fewest throws, or -1.
int minThrows(int n, const vector<vector<int>>& board) {
    int last = n * n;
    vector<int> throws(last + 1, -1), order = {1};
    throws[1] = 0;
    for (size_t at = 0; at < order.size(); at++) {
        int square = order[at];
        for (int step = square + 1; step <= square + 6 && step <= last; step++) {
            int row = (step - 1) / n, col = (step - 1) % n;
            if (row % 2 == 1) col = n - 1 - col;
            int jump = board[n - 1 - row][col];
            int to = jump == -1 ? step : jump;
            if (throws[to] == -1) {
                throws[to] = throws[square] + 1;  // viz: reach
                order.push_back(to);
            }
        }
    }
    return throws[last];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> board(n, vector<int>(n));
    for (auto& row : board)
        for (int& x : row) cin >> x;
    cout << minThrows(n, board) << '\n';
    return 0;
}

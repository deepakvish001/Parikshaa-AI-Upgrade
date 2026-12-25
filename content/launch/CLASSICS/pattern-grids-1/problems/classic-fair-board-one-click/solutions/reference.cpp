#include <bits/stdc++.h>
using namespace std;

// Return the board after the tap on (r, c).
vector<string> openCell(vector<string> board, int r, int c) {
    if (board[r][c] == '*') {
        board[r][c] = 'X';
        return board;
    }
    int rows = board.size(), cols = board[0].size();
    vector<vector<char>> listed(rows, vector<char>(cols, 0));
    listed[r][c] = 1;
    vector<pair<int, int>> todo = {{r, c}};
    while (!todo.empty()) {
        auto [i, j] = todo.back();  // viz: open
        todo.pop_back();
        int crackers = 0;
        for (int a = i - 1; a <= i + 1; a++)
            for (int b = j - 1; b <= j + 1; b++)
                if (a >= 0 && a < rows && b >= 0 && b < cols && board[a][b] == '*') crackers++;
        board[i][j] = '0' + crackers;
        if (crackers != 0) continue;
        for (int a = i - 1; a <= i + 1; a++) {
            for (int b = j - 1; b <= j + 1; b++) {
                if (a >= 0 && a < rows && b >= 0 && b < cols && !listed[a][b]) {
                    listed[a][b] = 1;
                    todo.push_back({a, b});
                }
            }
        }
    }
    return board;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols, r, c;
    cin >> rows >> cols;
    vector<string> board(rows);
    for (auto& line : board) cin >> line;
    cin >> r >> c;
    for (const auto& line : openCell(board, r, c)) cout << line << '\n';
    return 0;
}

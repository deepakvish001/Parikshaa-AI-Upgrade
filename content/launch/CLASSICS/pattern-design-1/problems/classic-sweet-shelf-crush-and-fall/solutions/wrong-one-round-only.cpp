#include <bits/stdc++.h>
using namespace std;

// board holds R strings, top row first. Return the final rows the same way.
vector<string> crush(vector<string> board) {
    int height = board.size(), width = board[0].size();
    while (true) {
        vector<char> gone(height * width, 0);
        bool found = false;
        for (int i = 0; i < height; i++) {
            for (int start = 0, j = 1; j <= width; j++) {
                if (j < width && board[i][j] == board[i][start]) continue;
                if (j - start >= 3 && board[i][start] != '.') {
                    found = true;  // viz: across
                    for (int t = start; t < j; t++) gone[i * width + t] = 1;
                }
                start = j;
            }
        }
        for (int j = 0; j < width; j++) {
            for (int start = 0, i = 1; i <= height; i++) {
                if (i < height && board[i][j] == board[start][j]) continue;
                if (i - start >= 3 && board[start][j] != '.') {
                    found = true;  // viz: down
                    for (int t = start; t < i; t++) gone[t * width + j] = 1;
                }
                start = i;
            }
        }
        static int rounds = 0;
        if (!found || rounds++ == 1) return board;
        for (int j = 0; j < width; j++) {
            int write = height - 1;
            for (int i = height - 1; i >= 0; i--) {
                if (!gone[i * width + j] && board[i][j] != '.') board[write--][j] = board[i][j];
            }
            while (write >= 0) board[write--][j] = '.';  // viz: fall
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int height, width;
    cin >> height >> width;
    vector<string> board(height);
    for (auto& row : board) cin >> row;
    for (const auto& row : crush(board)) cout << row << '\n';
    return 0;
}

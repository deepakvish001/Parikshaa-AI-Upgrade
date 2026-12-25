#include <bits/stdc++.h>
using namespace std;

static int number = 0;
static void fill(vector<vector<int>>& board, int top, int left, int size, int holeRow, int holeCol) {
    if (size == 1) return;
    int mine = ++number;  // viz: piece
    int half = size / 2;
    for (int down = 0; down < 2; down++) {
        for (int across = 0; across < 2; across++) {
            int qTop = top + down * half, qLeft = left + across * half;
            bool here = size == 2 ? (holeRow == qTop && holeCol == qLeft) : ((holeRow >= half) == (down == 1) && (holeCol >= half) == (across == 1));
            if (here) {
                fill(board, qTop, qLeft, half, holeRow, holeCol);
            } else {
                int row = top + half - 1 + down, col = left + half - 1 + across;
                board[row][col] = mine;
                fill(board, qTop, qLeft, half, row, col);
            }
        }
    }
}

// Return the floor as 2^k rows; r and c start at 1.
vector<vector<int>> paveFloor(int k, int r, int c) {
    int side = 1 << k;
    vector<vector<int>> board(side, vector<int>(side, 0));
    fill(board, 0, 0, side, r - 1, c - 1);
    return board;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, r, c;
    cin >> k >> r >> c;
    for (const vector<int>& row : paveFloor(k, r, c)) {
        for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
        cout << '\n';
    }
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// board has 9 strings of length 9. Return true if no group repeats a digit.
bool isClean(const vector<string>& board) {
    bool rows[9][10] = {}, cols[9][10] = {}, boxes[9][10] = {};
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == '.') continue;
            int digit = board[r][c] - '0';
            int box = r / 3 * 3 + c / 3;
            if (rows[r][digit] || cols[c][digit] || boxes[box][digit]) return false;  // viz: look
            rows[r][digit] = cols[c][digit] = boxes[box][digit] = true;
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        vector<string> board(9);
        for (auto& row : board) cin >> row;
        cout << (isClean(board) ? "YES" : "NO") << '\n';
    }
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// board[0] is slot 1. Add x to the board and return its slot number.
int addWagon(vector<int>& board, int x) {
    board.push_back(x);
    int i = board.size() - 1;
    while (i > 0 && board[(i - 1) / 2] > board[i]) {
        int above = (i - 1) / 2;
        swap(board[i], board[above]);  // viz: swap
        i = above;  // viz: at
    }
    return i + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> board(n);
    for (int& v : board) cin >> v;
    cout << addWagon(board, x) << '\n';
    for (int v : board) cout << v << ' ';
    cout << '\n';
    return 0;
}

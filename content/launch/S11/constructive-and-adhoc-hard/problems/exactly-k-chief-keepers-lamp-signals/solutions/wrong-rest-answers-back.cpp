#include <bits/stdc++.h>
using namespace std;

// Return n strings of length n, or an empty list when exactly k chiefs is impossible.
vector<string> chiefKeepers(int n, int k) {
    if (k == 2 || (k == 4 && n == 4)) return {};
    vector<string> start = {"0"};
    int core = k;
    if (k == 4) {
        start = {"01001", "00010", "11000", "10100", "01110"};
        core = 5;
    } else if (k % 2 == 0) {
        start = {"000011", "100101", "110000", "101000", "011100", "001110"};
    }
    vector<string> board(n, string(n, '0'));
    int size = start.size();
    for (int i = 0; i < size; i++) board[i].replace(0, size, start[i]);
    for (; size < core; size += 2) {
        int a = size, b = size + 1;
        board[a][b] = '1';
        for (int i = 0; i < size; i++) board[i][a] = board[b][i] = '1';
    }
    for (int j = size; j < n; j++)
        for (int i = 0; i < j; i++) ((i + j) % 2 && k > 3 ? board[j][i] : board[i][j]) = '1';
    return board;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<string> board = chiefKeepers(n, k);
        if (board.empty()) {
            cout << "NO\n";
            continue;
        }
        cout << "YES\n";
        for (auto& row : board) cout << row << '\n';
    }
    return 0;
}

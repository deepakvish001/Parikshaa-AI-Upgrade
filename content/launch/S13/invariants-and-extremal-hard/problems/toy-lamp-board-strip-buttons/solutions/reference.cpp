#include <bits/stdc++.h>
using namespace std;

// board holds R strings of 0 and 1. Return the fewest lit lamps.
int fewestLit(int a, int b, const vector<string>& board) {
    bool rowsShort = b <= a;
    int shortSide = min(a, b), longSide = max(a, b);
    vector<int> line(longSide, 0);
    for (int i = 0; i < (int)board.size(); i++) {
        for (int j = 0; j < (int)board[i].size(); j++) {
            if (board[i][j] != '1') continue;
            if (rowsShort) line[j % a] ^= 1 << (i % b);
            else line[i % b] ^= 1 << (j % a);
        }
    }
    vector<int> cost(1 << shortSide, 0);
    for (int x = 1; x < (1 << shortSide); x++) cost[x] = cost[x >> 1] + (x & 1);
    for (int& c : cost) c = min(c, shortSide - c);
    int best = shortSide * longSide;
    for (int flipped = 0; flipped < (1 << shortSide); flipped++) {
        int lit = 0;
        for (int x : line) lit += cost[flipped ^ x];
        best = min(best, lit);  // viz: try
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C, a, b;
    cin >> R >> C >> a >> b;
    vector<string> board(R);
    for (auto& row : board) cin >> row;
    cout << fewestLit(a, b, board) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// nim product of two numbers below 256
int product(int a, int b, int half = 4) {
    if (a < 2 || b < 2) return a * b;
    int mask = (1 << half) - 1;
    int high = product(a >> half, b >> half, half / 2);
    int low = product(a & mask, b & mask, half / 2);
    int cross = product((a >> half) ^ (a & mask), (b >> half) ^ (b & mask), half / 2);
    return ((cross ^ low) << half) ^ low ^ product(high, 1 << (half - 1), half / 2);
}

// a to the power 254
int inverse(int a) {
    int result = 1;
    for (int i = 0; i < 7; i++) {
        a = product(a, a);
        result = product(result, a);
    }
    return result;
}

// board[r][c] is '#' (black) or '.' (white). Return the number of winning first moves.
int winningMoves(int h, int w, const vector<string>& board) {
    int total = 0;
    for (int r = 1; r <= h; r++)
        for (int c = 1; c <= w; c++)
            if (board[r - 1][c - 1] == '#') total ^= product(r & -r, c & -c);
    if (total == 0) return 0;
    int gray[256], back[256], partner[256];
    for (int x = 0; x < 256; x++) {
        gray[x] = x ^ (x >> 1);
        back[gray[x]] = x;
    }
    for (int d = 1; d < 256; d++) partner[d] = product(total, inverse(d));
    int moves = 0;
    for (int r = 1; r <= h; r++) {
        vector<int> needed;
        for (int s = 0; s < r; s++) needed.push_back(partner[gray[r] ^ gray[s]]);
        for (int c = 1; c <= w; c++) {
            if (board[r - 1][c - 1] != '#') continue;
            int ways = 0;
            for (int v : needed) ways += back[gray[c] ^ v] < c;
            moves += ways;  // viz: tile
        }
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<string> board(h);
    for (auto& row : board) cin >> row;
    cout << winningMoves(h, w, board) << '\n';
    return 0;
}

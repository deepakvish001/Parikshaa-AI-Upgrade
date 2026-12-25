#include <bits/stdc++.h>
using namespace std;

// Return the number of windows whose rows all read the same both ways.
long long mirrorWindows(const vector<string>& board) {
    int h = board.size(), w = board[0].size();
    int size = 2 * w + 1;
    vector<vector<int>> radii(h, vector<int>(size, 0));
    for (int i = 0; i < h; i++) {
        string t(size, '#');
        for (int j = 0; j < w; j++) t[2 * j + 1] = board[i][j];
        vector<int>& d = radii[i];
        int center = 0, right = 0;
        for (int c = 0; c < size; c++) {
            int r = c < right ? min(right - c, d[2 * center - c]) : 0;
            while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
            d[c] = r;
            if (c + r > right) { center = c; right = c + r; }
        }
    }
    long long total = 0;
    vector<pair<int, int>> stack;
    for (int c = 1; c < size - 1; c += 2) {
        stack.clear();
        long long ending = 0;
        for (int i = 0; i < h; i++) {
            int value = (radii[i][c] + 1) / 2, rows = 1;
            while (!stack.empty() && stack.back().first >= value) {
                ending -= (long long)stack.back().first * stack.back().second;
                rows += stack.back().second;
                stack.pop_back();
            }
            stack.push_back({value, rows});
            ending += (long long)value * rows;
            total += ending;  // viz: add
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<string> board(h);
    for (auto& row : board) cin >> row;
    cout << mirrorWindows(board) << '\n';
    return 0;
}

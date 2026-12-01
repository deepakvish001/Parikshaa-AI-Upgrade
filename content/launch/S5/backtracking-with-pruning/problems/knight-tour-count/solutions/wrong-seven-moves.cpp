#include <bits/stdc++.h>
using namespace std;

// Bug: only 7 of the 8 knight moves are listed; (2, 1) is missing.
const int DR[7] = {-2, -2, -1, -1, 1, 1, 2};
const int DC[7] = {-1, 1, -2, 2, -2, 2, -1};

int rows, cols;
vector<string> grid;

long long countTours(int r, int c, int left) {
    if (left == 0) return 1;
    long long total = 0;
    for (int k = 0; k < 7; k++) {
        int nr = r + DR[k], nc = c + DC[k];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == '.') {
            grid[nr][nc] = 'v';
            total += countTours(nr, nc, left - 1);
            grid[nr][nc] = '.';
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int sr, sc;
        cin >> rows >> cols >> sr >> sc;
        grid.assign(rows, "");
        for (auto& s : grid) cin >> s;
        int freeCount = 0;
        for (auto& s : grid) for (char ch : s) freeCount += ch == '.';
        grid[sr][sc] = 'v';
        cout << countTours(sr, sc, freeCount - 1) << '\n';
    }
    return 0;
}

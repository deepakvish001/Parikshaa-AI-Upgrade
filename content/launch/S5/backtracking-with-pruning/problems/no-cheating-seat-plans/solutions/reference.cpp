#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> masks;  // masks[i]: the good student patterns of row i (bit j = seat j)
vector<int> rest;           // rest[i]: the most students rows i..r-1 can hold, each row on its own

// Counts the ways to seat left more students in rows i, i+1, ..., when row i-1 holds pattern prev.
long long countRows(int i, int prev, int left) {
    // Base case: every student has a seat, and the rows from i on stay empty: one placement.
    if (left == 0) return 1;  // viz: done
    // Capacity prune: even the fullest rows from i to the end cannot seat everyone left.
    if (left > rest[i]) return 0;  // viz: cut
    long long total = 0;
    for (int row : masks[i]) {
        int need = __builtin_popcount(row);
        if (need > left) continue;
        // No student diagonally behind a student of the row in front.
        if (((row << 1) & prev) || ((row >> 1) & prev)) continue;
        long long sub = countRows(i + 1, row, left - need);  // viz: try
        total += sub;
    }
    return total;
}

long long countSeatings(const vector<string>& hall, int m) {
    int r = hall.size(), c = hall[0].size();
    masks.assign(r, {});
    for (int i = 0; i < r; i++) {
        int broken = 0;
        for (int j = 0; j < c; j++)
            if (hall[i][j] == '#') broken |= 1 << j;
        // Good rows: no two students side by side, nobody on a broken seat.
        for (int row = 0; row < (1 << c); row++)
            if ((row & (row >> 1)) == 0 && (row & broken) == 0) masks[i].push_back(row);
    }
    rest.assign(r + 1, 0);
    for (int i = r - 1; i >= 0; i--) {
        int best = 0;
        for (int row : masks[i]) best = max(best, __builtin_popcount(row));
        rest[i] = rest[i + 1] + best;
    }
    return countRows(0, 0, m);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int r, c, m;
        cin >> r >> c >> m;
        vector<string> hall(r);
        for (auto& line : hall) cin >> line;
        cout << countSeatings(hall, m) << "\n";
    }
    return 0;
}

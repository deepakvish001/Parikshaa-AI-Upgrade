#include <bits/stdc++.h>
using namespace std;

int placeQueens(int r, int n, vector<int>& colOf, vector<bool>& colUsed, vector<bool>& d1, vector<bool>& d2,
                vector<int>& first) {
    // Base case: a queen stands in every row, and each one was checked when it was placed.
    if (r == n) {
        // Columns are tried from left to right, so the first board found is the first in dictionary order.
        if (first.empty()) first = colOf;
        return 1;  // viz: leaf
    }
    int ways = 0;
    for (int c = 0; c < n; c++) {
        // Check at once: the column, the r + c diagonal, and the r - c diagonal (shifted by n - 1 to be >= 0).
        if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;
        colOf[r] = c;
        colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;  // viz: place
        ways += placeQueens(r + 1, n, colOf, colUsed, d1, d2, first);
        // Backtrack: lift the queen, free its column and both diagonals.
        colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false;
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int q = 0; q < t; q++) {
        int n;
        cin >> n;
        vector<int> colOf(n, 0), first;
        vector<bool> colUsed(n, false), d1(2 * n - 1, false), d2(2 * n - 1, false);
        int count = placeQueens(0, n, colOf, colUsed, d1, d2, first);
        out += to_string(count) + "\n";  // viz: answer
        if (first.empty()) {
            out += "none\n";
        } else {
            for (int r = 0; r < n; r++) out += to_string(first[r] + 1) + (r + 1 < n ? " " : "\n");
        }
    }
    cout << out;
    return 0;
}

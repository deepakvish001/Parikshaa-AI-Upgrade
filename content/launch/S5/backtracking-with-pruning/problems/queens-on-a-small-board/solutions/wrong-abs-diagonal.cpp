#include <bits/stdc++.h>
using namespace std;

int placeQueens(int r, int n, vector<int>& colOf, vector<bool>& colUsed, vector<bool>& d1, vector<bool>& d2,
                vector<int>& first) {
    if (r == n) {
        if (first.empty()) first = colOf;
        return 1;
    }
    int ways = 0;
    for (int c = 0; c < n; c++) {
        // Wrong: r - c can be negative, and abs(r - c) was used to "fix" the index instead of + n - 1.
        // The index stays in range, but the diagonals r - c = k and r - c = -k now share one mark,
        // so many safe cells look attacked and boards are lost.
        int k = abs(r - c);
        if (colUsed[c] || d1[r + c] || d2[k]) continue;
        colOf[r] = c;
        colUsed[c] = d1[r + c] = d2[k] = true;
        ways += placeQueens(r + 1, n, colOf, colUsed, d1, d2, first);
        colUsed[c] = d1[r + c] = d2[k] = false;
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
        out += to_string(count) + "\n";
        if (first.empty()) {
            out += "none\n";
        } else {
            for (int r = 0; r < n; r++) out += to_string(first[r] + 1) + (r + 1 < n ? " " : "\n");
        }
    }
    cout << out;
    return 0;
}

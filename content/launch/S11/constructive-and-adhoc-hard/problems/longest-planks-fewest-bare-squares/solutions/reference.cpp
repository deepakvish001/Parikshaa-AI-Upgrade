#include <bits/stdc++.h>
using namespace std;

// Return the drawing as n strings of length m.
vector<string> layPlanks(int n, int m, int k) {
    vector<string> g(n, string(m, '.'));
    auto flat = [&](int row, int left, int width) {
        for (int c = left; c < left + width; c++) g[row][c] = '-';
    };
    auto standing = [&](int col, int top, int height) {
        for (int row = top; row < top + height; row++) g[row][col] = '|';
    };
    int r = n % k, s = m % k;
    if (n < k) {
        for (int row = 0; row < n; row++) flat(row, 0, m - s);
    } else if (m < k) {
        for (int col = 0; col < m; col++) standing(col, 0, n - r);
    } else if (r == 0 || s == 0 || r + s <= k) {
        for (int col = 0; col < m; col++) standing(col, 0, n - r);  // viz: tall
        for (int row = n - r; row < n; row++) flat(row, 0, m - s);  // viz: wide
    } else {
        for (int i = 0; i < r; i++) {
            flat(i, 0, k);      // viz: top
            flat(k + i, s, k);  // viz: bottom
        }
        for (int j = 0; j < s; j++) {
            standing(k + j, 0, k);  // viz: right
            standing(j, r, k);      // viz: left
        }
        for (int col = 0; col < m; col++) standing(col, k + r, n - k - r);
        for (int row = 0; row < k + r; row++) flat(row, k + s, m - k - s);
    }
    return g;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m, k;
        cin >> n >> m >> k;
        for (auto& row : layPlanks(n, m, k)) cout << row << '\n';
    }
    return 0;
}

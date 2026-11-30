#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: lays every sheet cell by cell, then counts. That is O(k * n * m) in the
// worst case, about 7 * 10^10 additions for 7 * 10^4 sheets that each cover almost a 1000 x 1000 yard.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, t;
    cin >> n >> m >> k >> t;
    vector<vector<int>> yard(n + 1, vector<int>(m + 1, 0));
    for (int s = 0; s < k; s++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        for (int r = r1; r <= r2; r++) {
            for (int c = c1; c <= c2; c++) yard[r][c] += 1;
        }
    }
    long long exact = 0, covered = 0;
    for (int r = 1; r <= n; r++) {
        for (int c = 1; c <= m; c++) {
            if (yard[r][c] == t) exact++;
            if (yard[r][c] > 0) covered++;
        }
    }
    cout << exact << ' ' << covered << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every k x k square is added again cell by cell.
// With a 600 x 700 grid and k = 320 that is 281 * 381 squares of 102400 cells, about 1.1 * 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<long long>> a(n, vector<long long>(m));
    for (auto& row : a)
        for (auto& x : row) cin >> x;
    long long best = LLONG_MIN;
    int br = 1, bc = 1;
    for (int r = 0; r + k <= n; r++) {
        for (int c = 0; c + k <= m; c++) {
            long long sum = 0;
            for (int i = r; i < r + k; i++)
                for (int j = c; j < c + k; j++) sum += a[i][j];
            if (sum > best) {
                best = sum;
                br = r + 1;
                bc = c + 1;
            }
        }
    }
    cout << best << " " << br << " " << bc << "\n";
    return 0;
}

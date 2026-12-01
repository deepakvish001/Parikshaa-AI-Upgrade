#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every top-left corner it adds up all k * k rents of the square.
// That is (n - k + 1) * (m - k + 1) * k * k additions, about 8 * 10^9 for n = m = 600, k = 300.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    long long S;
    cin >> n >> m >> k >> S;
    vector<vector<long long>> a(n, vector<long long>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> a[i][j];
    long long count = 0;
    for (int r = 0; r + k <= n; r++) {
        for (int c = 0; c + k <= m; c++) {
            long long total = 0;
            for (int i = r; i < r + k; i++)
                for (int j = c; j < c + k; j++) total += a[i][j];
            if (total <= S) count++;
        }
    }
    cout << count << '\n';
    return 0;
}

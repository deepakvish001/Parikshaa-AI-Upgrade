#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every query walks over every cell of its rectangle.
// With a 500 x 500 grid and 3.2 * 10^4 whole-grid queries that is 8 * 10^9 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<long long>> a(n + 1, vector<long long>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) cin >> a[i][j];
    string out;
    for (int k = 0; k < q; k++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        long long total = 0;
        for (int i = r1; i <= r2; i++)
            for (int j = c1; j <= c2; j++) total += a[i][j];
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<vector<long long>> a(n, vector<long long>(m));
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) cin >> a[i][j];
        // slash[i + j]: total of the "/" line through (i, j). back[i - j + m - 1]: total of the "\" line.
        // Fresh vectors for every test case, so nothing is left over from the last grid.
        vector<long long> slash(n + m - 1, 0), back(n + m - 1, 0);
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                slash[i + j] += a[i][j];
                back[i - j + m - 1] += a[i][j];
            }
        long long best = -1;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                // The plot under the drone is on both lines, so it is added twice: take it off once.
                long long seen = slash[i + j] + back[i - j + m - 1] - a[i][j];
                best = max(best, seen);  // viz: cell
            }
        cout << best << "\n";
    }
    return 0;
}

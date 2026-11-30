#include <bits/stdc++.h>
using namespace std;

// Wrong: uses >= in the comparison, so a later row with the same height takes over and the
// LAST tallest row is printed instead of the first.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    for (int c = 0; c < m; c++) {
        int best = 0;
        for (int r = 1; r < n; r++)
            if (g[r][c] >= g[best][c]) best = r;
        if (c > 0) cout << ' ';
        cout << best + 1;
    }
    cout << '\n';
    return 0;
}

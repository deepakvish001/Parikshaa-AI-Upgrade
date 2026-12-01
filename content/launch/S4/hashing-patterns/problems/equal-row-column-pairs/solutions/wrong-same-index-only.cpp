#include <bits/stdc++.h>
using namespace std;

// Mistake: only compares row r with column r (the same number), as in a symmetry check,
// so a row that equals a different column is never counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<long long>> g(n, vector<long long>(n));
    for (auto &row : g)
        for (auto &x : row) cin >> x;
    long long pairs = 0;
    for (int r = 0; r < n; r++) {
        bool same = true;
        for (int k = 0; k < n && same; k++)
            if (g[r][k] != g[k][r]) same = false;
        if (same) pairs++;
    }
    cout << pairs << "\n";
    return 0;
}

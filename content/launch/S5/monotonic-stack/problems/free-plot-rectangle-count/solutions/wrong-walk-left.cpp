#include <bits/stdc++.h>
using namespace std;

// For every bottom-right cell, walks left with the running minimum height and adds it: correct,
// but O(n * m^2), about 8 * 10^9 steps on a free 10 x 40000 plot.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (auto& row : g) cin >> row;
    vector<int> h(m, 0);
    long long total = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) h[c] = g[r][c] == '.' ? h[c] + 1 : 0;
        for (int c = 0; c < m; c++) {
            int low = INT_MAX;
            for (int l = c; l >= 0 && h[l] > 0; l--) {
                low = min(low, h[l]);
                total += low;
            }
        }
    }
    cout << total << '\n';
    return 0;
}

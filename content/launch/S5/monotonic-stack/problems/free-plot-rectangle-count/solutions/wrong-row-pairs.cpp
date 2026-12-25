#include <bits/stdc++.h>
using namespace std;

// For every pair of top and bottom rows keeps which columns are free all the way, and counts the runs:
// correct, but O(n^2 * m), about 8 * 10^9 steps on a free 40000 x 10 plot.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (auto& row : g) cin >> row;
    long long total = 0;
    for (int top = 0; top < n; top++) {
        vector<char> ok(m, 1);
        for (int bottom = top; bottom < n; bottom++) {
            long long run = 0;
            for (int c = 0; c < m; c++) {
                ok[c] &= g[bottom][c] == '.';
                run = ok[c] ? run + 1 : 0;
                total += run;
            }
        }
    }
    cout << total << '\n';
    return 0;
}

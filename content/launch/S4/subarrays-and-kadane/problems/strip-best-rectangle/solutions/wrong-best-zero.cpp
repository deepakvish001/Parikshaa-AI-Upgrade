#include <bits/stdc++.h>
using namespace std;

// Bug: starts the best total at 0 and drops a run as soon as it goes below 0. When every
// plot loses money, the true answer is the least bad single plot, but this prints 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> a(n, vector<long long>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> a[i][j];
    long long best = 0;
    for (int top = 0; top < n; top++) {
        vector<long long> col(m, 0);
        for (int bot = top; bot < n; bot++) {
            long long cur = 0;
            for (int j = 0; j < m; j++) {
                col[j] += a[bot][j];
                cur = max(0LL, cur + col[j]);
                best = max(best, cur);
            }
        }
    }
    cout << best << '\n';
    return 0;
}

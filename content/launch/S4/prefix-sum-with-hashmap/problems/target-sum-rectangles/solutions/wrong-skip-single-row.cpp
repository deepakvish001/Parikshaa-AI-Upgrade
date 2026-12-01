#include <bits/stdc++.h>
using namespace std;

// Bug: takes "a pair of rows" to mean 2 different rows, so bot starts at top + 1. Every rectangle
// that is only 1 row tall is never checked.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<long long>> g(n, vector<long long>(m));
    for (auto &row : g)
        for (auto &v : row) cin >> v;
    long long ans = 0;
    vector<long long> col(m);
    unordered_map<long long, long long> seen;
    for (int top = 0; top < n; top++) {
        col = g[top];
        for (int bot = top + 1; bot < n; bot++) {
            for (int c = 0; c < m; c++) col[c] += g[bot][c];
            seen.clear();
            seen[0] = 1;
            long long pre = 0;
            for (int c = 0; c < m; c++) {
                pre += col[c];
                auto it = seen.find(pre - k);
                if (it != seen.end()) ans += it->second;
                seen[pre]++;
            }
        }
    }
    cout << ans << "\n";
    return 0;
}

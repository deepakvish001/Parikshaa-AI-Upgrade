#include <bits/stdc++.h>
using namespace std;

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
    vector<long long> col(m);   // col[c] = sum of column c over the rows top..bot
    unordered_map<long long, long long> seen;   // prefix total -> how many prefixes so far have it
    seen.reserve(2 * m + 2);
    for (int top = 0; top < n; top++) {
        fill(col.begin(), col.end(), 0);
        for (int bot = top; bot < n; bot++) {
            for (int c = 0; c < m; c++) col[c] += g[bot][c];
            // count the column stretches of col whose total is k
            seen.clear();
            seen[0] = 1;
            long long pre = 0;
            for (int c = 0; c < m; c++) {
                pre += col[c];
                auto it = seen.find(pre - k);
                if (it != seen.end()) ans += it->second;
                seen[pre]++;   // viz: col
            }
        }
    }
    cout << ans << "\n";
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Bug: the rectangle formula forgets to add back the corner P[r1 - 1][c1 - 1]. That corner was
// subtracted twice (once with the rows above, once with the columns on the left), so every
// question with r1 > 1 and c1 > 1 comes out too small.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, q;
    cin >> n >> m >> k >> q;
    vector<vector<long long>> D(n + 2, vector<long long>(m + 2, 0));
    for (int t = 0; t < k; t++) {
        int r1, c1, r2, c2;
        long long v;
        cin >> r1 >> c1 >> r2 >> c2 >> v;
        D[r1][c1] += v;
        D[r1][c2 + 1] -= v;
        D[r2 + 1][c1] -= v;
        D[r2 + 1][c2 + 1] += v;
    }
    vector<vector<long long>> g(n + 1, vector<long long>(m + 1, 0)), P(n + 1, vector<long long>(m + 1, 0));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1];
            P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
        }
    }
    string out;
    for (int t = 0; t < q; t++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        long long ans = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1];
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

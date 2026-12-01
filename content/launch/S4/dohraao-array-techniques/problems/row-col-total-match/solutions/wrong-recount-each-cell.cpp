#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every cell it adds the whole row and the whole column
// again. That is n * m * (n + m) additions: about 2 * 10^10 for a 2 x 100000 grid.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> g(n, vector<long long>(m));
    for (auto& r : g)
        for (auto& x : r) cin >> x;
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            long long rs = 0, cs = 0;
            for (int c = 0; c < m; c++) rs += g[i][c];
            for (int r = 0; r < n; r++) cs += g[r][j];
            if (rs == cs) count++;
        }
    cout << count << "\n";
    return 0;
}

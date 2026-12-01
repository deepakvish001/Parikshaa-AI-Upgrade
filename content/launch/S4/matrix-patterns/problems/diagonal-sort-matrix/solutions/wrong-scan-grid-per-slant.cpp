#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every slant d = i - j it scans the WHOLE grid twice, once to collect
// the cells with i - j = d and once to write them back. That is (n + m - 1) * 2 * n * m steps:
// about 4 * 10^10 on a 2 x 100000 wall.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> g[i][j];
    vector<int> vals;
    for (int d = -(m - 1); d <= n - 1; d++) {
        vals.clear();
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (i - j == d) vals.push_back(g[i][j]);
        sort(vals.begin(), vals.end());
        size_t t = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (i - j == d) g[i][j] = vals[t++];
    }
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j > 0) out += ' ';
            out += to_string(g[i][j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

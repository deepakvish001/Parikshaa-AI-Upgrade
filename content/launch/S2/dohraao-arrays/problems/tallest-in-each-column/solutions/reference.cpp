#include <bits/stdc++.h>
using namespace std;

// For each column, walk down its rows and keep the box row of the tallest; strict > keeps the first.
vector<int> tallestRows(const vector<vector<int>>& g, int n, int m) {
    vector<int> ans;
    for (int c = 0; c < m; c++) {
        int best = 0;
        for (int r = 1; r < n; r++) {
            if (g[r][c] > g[best][c]) {  // viz: check
                best = r;
            }
        }
        ans.push_back(best + 1);  // viz: pick
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<int> ans = tallestRows(g, n, m);
    string out;
    for (int c = 0; c < m; c++) {
        if (c > 0) out += ' ';
        out += to_string(ans[c]);
    }
    out += '\n';
    cout << out;
    return 0;
}

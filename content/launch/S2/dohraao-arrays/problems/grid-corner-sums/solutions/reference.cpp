#include <bits/stdc++.h>
using namespace std;

// Add up the corner cells of the grid g, each corner cell once.
long long cornerSum(const vector<vector<long long>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<int> rows = (n == 1) ? vector<int>{0} : vector<int>{0, n - 1};
    vector<int> cols = (m == 1) ? vector<int>{0} : vector<int>{0, m - 1};
    long long total = 0;
    for (int r : rows) {
        for (int c : cols) {
            total += g[r][c];  // viz: add
        }
    }
    return total;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<vector<long long>> g(n, vector<long long>(m));
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) cin >> g[r][c];
        out += to_string(cornerSum(g)) + '\n';
    }
    cout << out;
    return 0;
}

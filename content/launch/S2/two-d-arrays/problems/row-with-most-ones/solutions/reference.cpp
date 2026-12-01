#include <bits/stdc++.h>
using namespace std;

// Staircase walk. Columns j .. m - 1 are 1 in the best row so far, so that row has m - j ones.
// A later row can only win if it also has a 1 at column j - 1; then we push j further left.
int rowWithMostOnes(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    int j = m;
    int best = -1;
    for (int i = 0; i < n; i++) {
        if (j > 0 && g[i][j - 1] == 1) {
            while (j > 0 && g[i][j - 1] == 1) {
                j--;  // viz: left
            }
            best = i + 1;  // viz: best
        }
    }
    return best;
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
        vector<vector<int>> g(n, vector<int>(m));
        for (int i = 0; i < n; i++)
            for (int c = 0; c < m; c++) cin >> g[i][c];
        out += to_string(rowWithMostOnes(g));
        out += '\n';
    }
    cout << out;
    return 0;
}

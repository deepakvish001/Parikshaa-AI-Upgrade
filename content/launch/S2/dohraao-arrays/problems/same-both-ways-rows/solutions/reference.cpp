#include <bits/stdc++.h>
using namespace std;

// A row reads the same both ways when every box j matches its mirror box m - 1 - j.
int countSameRows(const vector<vector<int>>& g, int n, int m) {
    int count = 0;
    for (int r = 0; r < n; r++) {
        bool same = true;
        for (int j = 0; j < m / 2; j++) {
            if (g[r][j] != g[r][m - 1 - j]) {  // viz: pair
                same = false;
                break;
            }
        }
        if (same) {
            count++;  // viz: count
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    cout << countSameRows(g, n, m) << '\n';
    return 0;
}

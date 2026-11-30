#include <bits/stdc++.h>
using namespace std;

// Check each pair once: cell (i, j) above the diagonal against its partner (j, i) below it.
bool isSymmetric(const vector<vector<int>>& g) {
    int n = g.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int a = g[i][j];
            int b = g[j][i];
            if (a != b) {  // viz: check
                return false;
            }
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> g(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> g[i][j];
    cout << (isSymmetric(g) ? "YES" : "NO") << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Wrong: compares only the first and the last value of each row, so 4 2 9 8 4 counts as the same both ways.
int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    int count = 0;
    for (int r = 0; r < n; r++) {
        if (g[r][0] == g[r][m - 1]) count++;
    }
    cout << count << '\n';
    return 0;
}

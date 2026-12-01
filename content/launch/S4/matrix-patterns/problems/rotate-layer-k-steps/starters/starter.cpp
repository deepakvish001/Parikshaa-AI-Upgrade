#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<int>> grid(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> grid[i][j];
    // TODO: turn every ring k steps clockwise
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j) out += ' ';
            out += to_string(grid[i][j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

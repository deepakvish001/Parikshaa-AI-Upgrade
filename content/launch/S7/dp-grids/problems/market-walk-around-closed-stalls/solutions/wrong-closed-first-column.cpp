#include <bits/stdc++.h>
using namespace std;

int countWays(const vector<string>& grid) {
    int m = grid[0].size();
    vector<int> ways(m, 0);
    ways[0] = 1;
    for (const string& row : grid) {
        ways[0] = 1;
        for (int c = 0; c < m; c++) {
            if (row[c] == '#') {
                ways[c] = 0;  // viz: block
            } else if (c > 0) {
                ways[c] = (ways[c] + ways[c - 1]) % 1000000007;  // viz: add
            }
        }
    }
    return ways[m - 1];
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> grid(n);
    for (auto& row : grid) cin >> row;
    cout << countWays(grid) << '\n';
    return 0;
}

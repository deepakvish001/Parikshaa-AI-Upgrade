#include <bits/stdc++.h>
using namespace std;

// Return n strings of length m ('-', '|', pillar '#') with exactly h flat planks, or an empty vector if none.
vector<string> layPlanks(int n, int m, int h, int r, int c) {
    if (n % 2 == 0 || m % 2 == 0 || (r + c) % 2 != 0) return {};
    int most = (n * m - 1) / 2 - (r % 2 ? (n - 1) / 2 : (n + 1) / 2);
    int least = c % 2 ? (m - 1) / 2 : (m + 1) / 2;
    if (h < least || h > most || (most - h) % 2 != 0) return {};
    vector<string> grid(n, string(m, '-'));
    int R = r - 1, C = c - 1;
    vector<pair<int, int>> squares;
    vector<int> pairs;
    grid[R][C] = '#';
    if (r % 2) {
        for (int i = 0; i < R; i += 2) pairs.push_back(i);
        for (int i = R + 1; i < n; i += 2) pairs.push_back(i);
    } else {
        grid[R - 1][C + 1] = grid[R][C + 1] = '|';
        grid[R][C - 1] = grid[R + 1][C - 1] = '|';
        for (int j = 0; j < C - 1; j += 2) squares.push_back({R - 1, j});
        for (int j = C + 2; j < m; j += 2) squares.push_back({R - 1, j});
        for (int i = 0; i < R - 1; i += 2) pairs.push_back(i);
        for (int i = R + 2; i < n; i += 2) pairs.push_back(i);
    }
    for (int i : pairs) {
        grid[i][0] = grid[i + 1][0] = '|';
        for (int j = 1; j < m; j += 2) squares.push_back({i, j});
    }
    for (int s = 0; s < (most - h) / 2; s++) {
        int i = squares[s].first, j = squares[s].second;
        grid[i][j] = grid[i][j + 1] = grid[i + 1][j] = grid[i + 1][j + 1] = '|';  // viz: turn
    }
    return grid;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m, h, r, c;
        cin >> n >> m >> h >> r >> c;
        vector<string> grid = layPlanks(n, m, h, r, c);
        if (grid.empty()) cout << -1 << '\n';
        for (const string& row : grid) cout << row << '\n';
    }
    return 0;
}

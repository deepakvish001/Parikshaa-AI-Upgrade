#include <bits/stdc++.h>
using namespace std;

// Move every ring lane of the grid, in place.
void turnLanes(vector<vector<int>>& yard, int k) {
    int r = yard.size(), c = yard[0].size();
    for (int t = 0; t < min(r, c) / 2; t++) {
        int bot = r - 1 - t, right = c - 1 - t;
        vector<pair<int, int>> cells;
        for (int j = t; j < right; j++) cells.push_back({t, j});
        for (int i = t; i < bot; i++) cells.push_back({i, right});
        for (int j = right; j > t; j--) cells.push_back({bot, j});
        for (int i = bot; i > t; i--) cells.push_back({i, t});
        int len = cells.size();
        int s = k % len;
        if (t % 2 == 1) s = (len - s) % len;  // viz: turn
        vector<int> values;
        for (auto [i, j] : cells) values.push_back(yard[i][j]);  // viz: read
        for (int p = 0; p < len; p++) {
            auto [i, j] = cells[(p + s) % len];
            yard[i][j] = values[p];
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, k;
    cin >> r >> c >> k;
    vector<vector<int>> yard(r, vector<int>(c));
    for (auto& row : yard)
        for (int& x : row) cin >> x;
    turnLanes(yard, k);
    for (auto& row : yard)
        for (int j = 0; j < c; j++) cout << row[j] << (j + 1 < c ? ' ' : '\n');
    return 0;
}

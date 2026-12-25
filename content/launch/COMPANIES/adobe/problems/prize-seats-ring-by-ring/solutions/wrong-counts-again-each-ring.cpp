#include <bits/stdc++.h>
using namespace std;

// grid is a list of rows. Return the picked tokens.
vector<int> prizeTokens(const vector<vector<int>>& grid, int k) {
    vector<int> picked;
    int count_ = 0;
    int top = 0, bottom = grid.size() - 1, left = 0, right = grid[0].size() - 1;
    bool anti = false;
    while (top <= bottom && left <= right) {
        vector<pair<int, int>> ring;
        count_ = 0;
        for (int c = left; c <= right; c++) ring.push_back({top, c});
        for (int r = top + 1; r <= bottom; r++) ring.push_back({r, right});
        if (top < bottom && left < right) {
            for (int c = right - 1; c >= left; c--) ring.push_back({bottom, c});
            for (int r = bottom - 1; r > top; r--) ring.push_back({r, left});
            if (anti) reverse(ring.begin() + 1, ring.end());
        }
        for (auto [r, c] : ring) {
            count_++;
            if (count_ % k == 0) picked.push_back(grid[r][c]);  // viz: walk
        }
        top++, bottom--, left++, right--;
        anti = !anti;
    }
    return picked;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols, k;
    cin >> rows >> cols >> k;
    vector<vector<int>> grid(rows, vector<int>(cols));
    for (auto& row : grid)
        for (int& x : row) cin >> x;
    vector<int> picked = prizeTokens(grid, k);
    if (picked.empty()) cout << -1;
    for (size_t i = 0; i < picked.size(); i++) cout << (i ? " " : "") << picked[i];
    cout << '\n';
    return 0;
}

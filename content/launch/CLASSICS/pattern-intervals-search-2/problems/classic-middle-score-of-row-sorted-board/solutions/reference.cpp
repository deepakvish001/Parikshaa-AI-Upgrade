#include <bits/stdc++.h>
using namespace std;

// Every row of grid is sorted. Return the median of all the values.
int middleScore(const vector<vector<int>>& grid) {
    int need = (int)(grid.size() * grid[0].size()) / 2 + 1;
    int lo = grid[0].front(), hi = grid[0].back();
    for (const vector<int>& row : grid) {
        if (row.front() < lo) lo = row.front();
        if (row.back() > hi) hi = row.back();
    }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        int total = 0;
        for (const vector<int>& row : grid)
            total += upper_bound(row.begin(), row.end(), mid) - row.begin();
        bool low = total < need;  // viz: count
        if (low) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> grid(r, vector<int>(c));
    for (auto& row : grid)
        for (int& x : row) cin >> x;
    cout << middleScore(grid) << '\n';
    return 0;
}

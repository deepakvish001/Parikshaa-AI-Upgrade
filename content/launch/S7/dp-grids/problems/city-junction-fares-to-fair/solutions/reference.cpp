#include <bits/stdc++.h>
using namespace std;

int cheapestTrip(const vector<vector<int>>& east, const vector<vector<int>>& south) {
    int n = east.size();
    int m = east[0].size() + 1;
    vector<int> cost(m, 0);
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            int north = r > 0 ? cost[c] + south[r - 1][c] : 1000000000;
            int west = c > 0 ? cost[c - 1] + east[r][c - 1] : 1000000000;
            cost[c] = r + c > 0 ? std::min(north, west) : 0;  // viz: junction
        }
    }
    return cost[m - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> east(n, vector<int>(m - 1)), south(n - 1, vector<int>(m));
    for (auto& row : east)
        for (int& x : row) cin >> x;
    for (auto& row : south)
        for (int& x : row) cin >> x;
    cout << cheapestTrip(east, south) << '\n';
    return 0;
}

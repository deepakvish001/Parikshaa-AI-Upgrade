#include <bits/stdc++.h>
using namespace std;

long long leastClimb(const vector<vector<int>>& h) {
    int r = h.size(), c = h[0].size();
    vector<long long> cost(c, 0);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            if (i == 0 && j == 0) continue;
            long long above = i ? cost[j] + max(0, h[i][j] - h[i - 1][j]) : LLONG_MAX;
            long long left = j ? cost[j - 1] + max(0, h[i][j] - h[i][j - 1]) : LLONG_MAX;
            cost[j] = min(above, left);  // viz: cell
        }
    }
    return cost[c - 1];
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> h(r, vector<int>(c));
    for (auto& row : h) for (int& x : row) cin >> x;
    cout << leastClimb(h) << '\n';
    return 0;
}

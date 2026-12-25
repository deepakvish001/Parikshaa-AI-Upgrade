#include <bits/stdc++.h>
using namespace std;

int clearViews(const vector<vector<int>>& height) {
    int m = height[0].size(), total = 0;
    vector<int> tallest(m, 0);
    for (const auto& row : height) {
        for (int c = 0; c < m; c++) {
            int front = tallest[c];
            if (c > 0) front = max(front, tallest[c - 1]);
            if (c + 1 < m) front = max(front, tallest[c + 1]);
            if (row[c] > 0 && row[c] >= front) total++;
        }
        for (int c = 0; c < m; c++) tallest[c] = max(tallest[c], row[c]);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> height(n, vector<int>(m));
    for (auto& row : height)
        for (auto& x : row) cin >> x;
    cout << clearViews(height) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Four bounds close in after each side. The last two sides of a ring run only if a row or a column is left.
vector<int> spiralOrder(const vector<vector<int>>& g, int n, int m) {
    vector<int> order;
    order.reserve((size_t)n * m);
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) order.push_back(g[top][c]);
        top++;  // viz: top
        for (int r = top; r <= bottom; r++) order.push_back(g[r][right]);
        right--;  // viz: right
        if (top <= bottom) {
            for (int c = right; c >= left; c--) order.push_back(g[bottom][c]);
            bottom--;  // viz: bottom
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) order.push_back(g[r][left]);
            left++;  // viz: left
        }
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<int> order = spiralOrder(g, n, m);
    string out;
    for (size_t k = 0; k < order.size(); k++) {
        if (k > 0) out += ' ';
        out += to_string(order[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}

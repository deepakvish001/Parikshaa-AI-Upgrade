#include <bits/stdc++.h>
using namespace std;

// Wrong: walks the bottom row and the left column of every ring without checking that a row and a column
// are still left, so when the last ring is a single row or column it is walked twice.
int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    vector<int> order;
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) order.push_back(g[top][c]);
        top++;
        for (int r = top; r <= bottom; r++) order.push_back(g[r][right]);
        right--;
        for (int c = right; c >= left; c--) order.push_back(g[bottom][c]);
        bottom--;
        for (int r = bottom; r >= top; r--) order.push_back(g[r][left]);
        left++;
    }
    for (size_t k = 0; k < order.size(); k++) {
        if (k > 0) cout << ' ';
        cout << order[k];
    }
    cout << '\n';
    return 0;
}

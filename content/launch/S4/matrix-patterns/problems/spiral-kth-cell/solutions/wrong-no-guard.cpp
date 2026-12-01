#include <bits/stdc++.h>
using namespace std;

// Mistake: walks the bottom row and the left column without checking top <= bottom and
// left <= right first. When n != m the last layer is a single row or column, and it is walked
// twice (forward, then back), so the list holds more than n * m cells and k = n * m + 1 finds a
// code instead of -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& x : row) cin >> x;
    vector<int> order;
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) order.push_back(g[top][j]);
        top++;
        for (int i = top; i <= bottom; i++) order.push_back(g[i][right]);
        right--;
        for (int j = right; j >= left; j--) order.push_back(g[bottom][j]);
        bottom--;
        for (int i = bottom; i >= top; i--) order.push_back(g[i][left]);
        left++;
    }
    if (k <= (long long)order.size()) cout << order[k - 1] << "\n";
    else cout << -1 << "\n";
    return 0;
}

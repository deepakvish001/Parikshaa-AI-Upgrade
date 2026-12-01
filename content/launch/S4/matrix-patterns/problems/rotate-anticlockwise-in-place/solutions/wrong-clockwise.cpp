#include <bits/stdc++.h>
using namespace std;

// Mistake: transpose, then reverse each ROW. That is the quarter turn to the RIGHT (clockwise),
// the rule from the photo problem, not the turn to the left that is asked here.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> a(n, vector<int>(n));
    for (auto& row : a)
        for (auto& x : row) cin >> x;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) swap(a[i][j], a[j][i]);
    for (auto& row : a) reverse(row.begin(), row.end());
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) cout << a[i][j] << (j == n - 1 ? '\n' : ' ');
    }
    return 0;
}

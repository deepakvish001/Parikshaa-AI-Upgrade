#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> a(n, vector<long long>(m));
    for (auto& r : a)
        for (auto& v : r) cin >> v;
    string out;
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    while (top <= bottom && left <= right) {
        // A ring total can reach about 2.4 * 10^12, so long long.
        long long s = 0;
        for (int j = left; j <= right; j++) s += a[top][j];  // viz: top
        for (int i = top + 1; i <= bottom; i++) s += a[i][right];  // viz: right
        if (top < bottom) {  // a second row exists: add the bottom row, without its right corner
            for (int j = right - 1; j >= left; j--) s += a[bottom][j];  // viz: bottom
        }
        if (left < right) {  // a second column exists: add the left column, without both corners
            for (int i = bottom - 1; i > top; i--) s += a[i][left];  // viz: left
        }
        out += to_string(s) + "\n";  // viz: ring
        top++, bottom--, left++, right--;
    }
    cout << out;
    return 0;
}

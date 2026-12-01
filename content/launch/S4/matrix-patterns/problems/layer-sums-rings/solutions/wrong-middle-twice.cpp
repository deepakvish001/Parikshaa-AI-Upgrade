#include <bits/stdc++.h>
using namespace std;

// Mistake: handles the corners correctly but has no "if (top < bottom)" / "if (left < right)" checks.
// When the last ring is a single row, the bottom-row loop walks the same row again; when it is a
// single column, the left-column loop walks it again. The middle ring is counted twice.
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
        long long s = 0;
        for (int j = left; j <= right; j++) s += a[top][j];
        for (int i = top + 1; i <= bottom; i++) s += a[i][right];
        for (int j = right - 1; j >= left; j--) s += a[bottom][j];
        for (int i = bottom - 1; i > top; i--) s += a[i][left];
        out += to_string(s) + "\n";
        top++, bottom--, left++, right--;
    }
    cout << out;
    return 0;
}

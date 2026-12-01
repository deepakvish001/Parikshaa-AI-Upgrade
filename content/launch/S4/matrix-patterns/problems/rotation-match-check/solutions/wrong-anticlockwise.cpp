#include <bits/stdc++.h>
using namespace std;

// Mistake: turns the stencil the wrong way. Transpose + reverse each COLUMN is an anticlockwise
// quarter turn, so a stencil that needs 270 degrees clockwise is reported as 90, and 90 as 270.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> a(n), b(n);
    for (auto& row : a) cin >> row;
    for (auto& row : b) cin >> row;
    for (int step = 0; step < 4; step++) {
        if (a == b) {
            cout << 90 * step << "\n";
            return 0;
        }
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) swap(a[i][j], a[j][i]);
        for (int top = 0, bot = n - 1; top < bot; top++, bot--) swap(a[top], a[bot]);
    }
    cout << -1 << "\n";
    return 0;
}

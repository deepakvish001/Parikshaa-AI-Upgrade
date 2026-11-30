#include <bits/stdc++.h>
using namespace std;

// Bug: every time fits in an int (|t| <= 2 * 10^9 < 2147483647), so the whole program uses int.
// But a gap such as 1500000000 - (-2000000000) = 3500000000 does not fit: it wraps to a
// negative number, and the real largest gap is never chosen.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (auto &x : t) cin >> x;
    sort(t.begin(), t.end());
    int best = -1, a = 0, b = 0;
    for (int i = 1; i < n; i++) {
        int g = t[i] - t[i - 1];
        if (g > best) best = g, a = t[i - 1], b = t[i];
    }
    cout << best << ' ' << a << ' ' << b << '\n';
    return 0;
}

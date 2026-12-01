#include <bits/stdc++.h>
using namespace std;

// Bug: uses the angle atan2(y, x) as the key. It does keep the 2 sides apart, but a double has
// only about 16 digits: rays like (t, t - 1) and (t + 1, t) for t near 10^9 differ by about
// 10^-18 radians and get the same double, so different rays are merged.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<double, int> cnt;
    int best = 0;
    for (int i = 0; i < n; i++) {
        long long x, y;
        cin >> x >> y;
        double a = atan2((double)y, (double)x);
        best = max(best, ++cnt[a]);
    }
    cout << best << "\n";
    return 0;
}

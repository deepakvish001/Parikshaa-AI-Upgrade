#include <bits/stdc++.h>
using namespace std;

// Wrong: counts g / x new poles for a gap g. When x divides g that is 1 pole too many:
// a gap of 10 with x = 5 needs 1 pole (at 5), not 2. The answer comes out too large.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    long long mx = 0;
    for (int i = 0; i + 1 < n; i++) mx = max(mx, p[i + 1] - p[i]);
    long long lo = 1, hi = mx, ans = mx;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long c = 0;
        for (int i = 0; i + 1 < n; i++) c += (p[i + 1] - p[i]) / mid;
        if (c <= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

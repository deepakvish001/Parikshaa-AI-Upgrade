#include <bits/stdc++.h>
using namespace std;

// Wrong: takes hi = INT_MAX "because the inputs fit in int". The n-th lucky ticket can be up to
// n * min(a, b) = 10^18, so every answer above 2^31 - 1 is missed and hi itself is printed.
long long gcd_ll(long long x, long long y) {
    while (y) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n, a, b;
        cin >> n >> a >> b;
        long long lc = a / gcd_ll(a, b) * b;
        long long lo = 1, hi = INT_MAX, ans = hi;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            long long c = mid / a + mid / b - mid / lc;
            if (c >= n) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        cout << ans << '\n';
    }
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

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
    string out;
    while (q--) {
        long long n, a, b;
        cin >> n >> a >> b;
        long long lc = a / gcd_ll(a, b) * b;   // divide first: a * b could be 10^18 already
        long long lo = 1, hi = n * min(a, b), ans = hi;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            long long c = mid / a + mid / b - mid / lc;   // lucky tickets from 1 to mid
            if (c >= n) {
                ans = mid;   // viz: yes
                hi = mid - 1;
            } else {
                lo = mid + 1;   // viz: no
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

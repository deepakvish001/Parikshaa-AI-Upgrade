#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int qi = 0; qi < q; qi++) {
        long long n;
        cin >> n;
        // The answer k is at most n and below 2 * 10^6, so the search range is 1..min(n, 2 * 10^6).
        long long lo = 1, hi = min(n, 2000000LL);
        long long ans = 0;  // the largest k found so far that fits
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            // 1^3 + ... + mid^3 = t * t with t = 1 + ... + mid. Test t * t <= n as t <= n / t,
            // so no number above 10^18 is ever formed (t is at most about 2 * 10^12).
            long long t = mid * (mid + 1) / 2;
            if (t <= n / t) {
                ans = mid;  // viz: fits
                lo = mid + 1;  // mid fits: remember it and look for a taller tower
            } else {
                hi = mid - 1;  // viz: too-big
            }
        }
        out += to_string(ans);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}

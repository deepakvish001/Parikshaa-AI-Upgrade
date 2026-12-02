#include <bits/stdc++.h>
using namespace std;

// Mistake: estimates the answer as about N^(1/4) and sets hi = 31623 (10^18 to the power 1/4).
// But S(k) is about k^4 / 4, so k can reach about 1.41 * N^(1/4) = 44720, and every answer
// above 31623 is cut down to 31623.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n;
        cin >> n;
        long long lo = 1, hi = min(n, 31623LL), ans = 0;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            long long t = mid * (mid + 1) / 2;
            if (t <= n / t) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        cout << ans << "\n";
    }
    return 0;
}

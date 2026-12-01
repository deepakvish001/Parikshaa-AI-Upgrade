#include <bits/stdc++.h>
using namespace std;

// Correct answers but too slow: the check always loops over the n rows, even when n is the long
// side (up to 10^9). About 47 checks of 10^9 steps each.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m, k;
    cin >> n >> m >> k;
    long long lo = 1, hi = n * m, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long total = 0;
        for (long long i = 1; i <= n; i++) total += min(m, mid / i);
        if (total >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

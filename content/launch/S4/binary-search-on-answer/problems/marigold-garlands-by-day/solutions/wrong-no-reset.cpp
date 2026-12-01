#include <bits/stdc++.h>
using namespace std;

// Mistake: after a garland is tied, the run of open flowers is not set back to 0. So a long run
// of open flowers counts a new garland at every plant after the k-th, reusing the same flowers.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m, k;
    cin >> n >> m >> k;
    vector<long long> b(n);
    for (auto& v : b) cin >> v;
    if (m * k > n) {
        cout << -1 << '\n';
        return 0;
    }
    long long lo = *min_element(b.begin(), b.end()), hi = *max_element(b.begin(), b.end()), ans = -1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long made = 0, run = 0;
        for (long long v : b) {
            if (v <= mid) {
                run++;
                if (run >= k) made++;
            } else {
                run = 0;
            }
        }
        if (made >= m) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

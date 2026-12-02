#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    sort(b.begin(), b.end());
    // A gap can be 2 * 10^9, just under the int limit; long long leaves room to spare.
    long long r = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        // Closed search: the first router at or after x. If there is none, j stays m.
        int lo = 0, hi = m - 1, j = m;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (b[mid] >= x) {
                j = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        long long d = LLONG_MAX;
        if (j < m) d = b[j] - x;
        if (j > 0) d = min(d, x - b[j - 1]);
        r = max(r, d);  // viz: room
    }
    cout << r << "\n";  // viz: done
    return 0;
}

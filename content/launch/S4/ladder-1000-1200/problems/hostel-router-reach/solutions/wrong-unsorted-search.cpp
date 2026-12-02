#include <bits/stdc++.h>
using namespace std;

// Mistake: runs the search on the routers in input order, without sorting them first, so the
// "first router at or after x" it finds is often not the nearest one.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    long long r = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        int lo = 0, hi = m - 1, j = m;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (b[mid] >= x) { j = mid; hi = mid - 1; } else lo = mid + 1;
        }
        long long d = LLONG_MAX;
        if (j < m) d = llabs(b[j] - x);
        if (j > 0) d = min(d, llabs(x - b[j - 1]));
        r = max(r, d);
    }
    cout << r << "\n";
    return 0;
}

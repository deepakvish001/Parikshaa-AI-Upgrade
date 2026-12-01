#include <bits/stdc++.h>
using namespace std;

int n;
long long k;
vector<long long> s, d;

// How many cells have price <= x? Stops as soon as the count reaches k.
long long countAtMost(long long x) {
    long long j = n;   // cells of the current row with price <= x; only moves left as the row goes down
    long long total = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;
        if (j == 0) break;
        total += j;
        if (total >= k) return total;   // cap: we only need to know "at least k"
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> k;
    s.resize(n);
    d.resize(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> d[i];
    long long lo = s[0];                                // the cheapest cell, row 1, column 1
    long long hi = s[n - 1] + (long long)(n - 1) * d[n - 1];   // the costliest cell, row n, column n
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = countAtMost(mid);   // viz: probe
        if (cnt >= k) {
            ans = mid;
            hi = mid - 1;   // viz: keep
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

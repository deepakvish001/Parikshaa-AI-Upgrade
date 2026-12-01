#include <bits/stdc++.h>
using namespace std;

int n;
long long k;
vector<long long> gaps;

// New poles needed so that no gap is longer than x. A gap g needs ceil(g / x) - 1 = (g - 1) / x.
// It stops early once the count passes k: then the exact count no longer matters.
long long need(long long x) {
    long long c = 0;
    for (long long g : gaps) {
        c += (g - 1) / x;
        if (c > k) return c;
    }
    return c;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> k;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    long long mx = 0;
    for (int i = 0; i + 1 < n; i++) {
        gaps.push_back(p[i + 1] - p[i]);
        mx = max(mx, gaps.back());
    }
    long long lo = 1, hi = mx, ans = mx;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long c = need(mid);
        if (c <= k) {
            ans = mid;   // viz: yes
            hi = mid - 1;
        } else {
            lo = mid + 1;   // viz: no
        }
    }
    cout << ans << '\n';
    return 0;
}

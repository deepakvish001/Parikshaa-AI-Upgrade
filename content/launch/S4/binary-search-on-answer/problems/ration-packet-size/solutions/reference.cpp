#include <bits/stdc++.h>
using namespace std;

// Bags needed with bag size p: a shop that needs x kilos gets ceil(x / p) bags.
// x can be 10^12 and the count 5 * 10^16, so everything is long long; we stop once the count passes t.
long long bagsAt(const vector<long long>& a, long long p, long long t) {
    long long total = 0;
    for (long long x : a) {
        total += (x + p - 1) / p;
        if (total > t) return total;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // Every shop needs at least 1 bag, whatever the size. With fewer than n bags nothing works.
    if (t < n) {
        cout << -1 << "\n";
        return 0;
    }
    // Decision: are t bags enough with size p? If p works, p + 1 works too.
    // lo = 1 is the smallest bag; hi = max(a) works, because then every shop gets 1 bag and n <= t.
    long long lo = 1, hi = *max_element(a.begin(), a.end());
    long long ans = hi;  // viz: range
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long bags = bagsAt(a, mid, t);  // viz: mid
        if (bags <= t) {
            ans = mid;
            hi = mid - 1;  // viz: yes
        } else {
            lo = mid + 1;  // viz: no
        }
    }
    cout << ans << " " << bagsAt(a, ans, t) << "\n";
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Mistake: counts the bags of a shop as x / p, rounded down. A shop that needs 13 kilos with
// 7-kilo bags gets 2 bags, not 1, so this count is too small and too small a size seems enough.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    if (t < n) {
        cout << -1 << "\n";
        return 0;
    }
    auto bags = [&](long long p) {
        long long total = 0;
        for (long long x : a) {
            total += x / p;
            if (total > t) return total;
        }
        return total;
    };
    long long lo = 1, hi = *max_element(a.begin(), a.end()), ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (bags(mid) <= t) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << " " << bags(ans) << "\n";
    return 0;
}

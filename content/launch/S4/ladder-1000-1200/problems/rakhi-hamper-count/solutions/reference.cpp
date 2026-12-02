#include <bits/stdc++.h>
using namespace std;

int n;
long long k;
vector<long long> a, b;

// Can we pack x hampers? Add up what must be bought, and stop as soon as it passes k, so the
// running total never grows far beyond k (no overflow even for a careless upper bound).
bool can_pack(long long x) {
    long long need = 0;
    for (int i = 0; i < n; i++) {
        long long want = a[i] * x;  // x <= (b[i] + k) / a[i], so want <= 2 * 10^9
        if (want > b[i]) {
            need += want - b[i];
            if (need > k) return false;
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> k;
    a.resize(n);
    b.resize(n);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    // lo: the stock alone allows lo hampers. hi: x * a[i] <= b[i] + k for every i.
    long long lo = LLONG_MAX, hi = LLONG_MAX;
    for (int i = 0; i < n; i++) {
        lo = min(lo, b[i] / a[i]);
        hi = min(hi, (b[i] + k) / a[i]);
    }
    long long ans = lo;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (can_pack(mid)) {
            ans = mid;
            lo = mid + 1;  // viz: yes
        } else {
            hi = mid - 1;  // viz: no
        }
    }
    cout << ans << "\n";  // viz: done
    return 0;
}

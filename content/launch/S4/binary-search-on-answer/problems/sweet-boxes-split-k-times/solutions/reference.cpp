#include <bits/stdc++.h>
using namespace std;

// Splits needed so that no box has more than x pieces, stopping as soon as the total passes k.
// A box of s pieces becomes ceil(s / x) boxes, which takes (s - 1) / x splits.
long long splitsNeededUpTo(const vector<long long>& a, long long x, long long k) {
    long long need = 0;
    for (long long s : a) {
        need += (s - 1) / x;
        if (need > k) return need;
    }
    return need;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // "first true": the smallest x with splitsNeededUpTo(x) <= k
    long long lo = 1, hi = *max_element(a.begin(), a.end());
    long long ans = hi;   // x = max(a) needs no split at all
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long need = splitsNeededUpTo(a, mid, k);   // viz: probe
        if (need <= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

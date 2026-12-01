#include <bits/stdc++.h>
using namespace std;

// Bug: starts ans at 1, as if 1 cm pieces always worked. When the coils add up to fewer than
// k centimetres, no length works and the answer must be 0, but this prints 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> L(n);
    for (auto& x : L) cin >> x;
    long long lo = 1, hi = *max_element(L.begin(), L.end());
    long long ans = 1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = 0;
        for (long long len : L) {
            cnt += len / mid;
            if (cnt >= k) break;
        }
        if (cnt >= k) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

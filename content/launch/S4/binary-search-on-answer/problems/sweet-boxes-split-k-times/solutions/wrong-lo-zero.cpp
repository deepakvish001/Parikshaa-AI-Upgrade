#include <bits/stdc++.h>
using namespace std;

// Bug: starts the search at lo = 0, "the smallest number". When the answer is 1 every probe says
// yes, hi walks down to 0, mid becomes 0 and (s - 1) / 0 divides by zero: undefined behaviour,
// in practice a crash (SIGFPE).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long lo = 0, hi = *max_element(a.begin(), a.end());
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long need = 0;
        for (long long s : a) {
            need += (s - 1) / mid;
            if (need > k) break;
        }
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

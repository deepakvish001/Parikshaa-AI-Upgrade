#include <bits/stdc++.h>
using namespace std;

// How many pieces of length x the coils give, stopping as soon as there are k:
// the count stays at most k + 10^9, far inside long long.
long long piecesUpTo(const vector<long long>& L, long long x, long long k) {
    long long cnt = 0;
    for (long long len : L) {
        cnt += len / x;
        if (cnt >= k) return cnt;
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> L(n);
    for (auto& x : L) cin >> x;
    // "last true": the largest x with piecesUpTo(x) >= k
    long long lo = 1, hi = *max_element(L.begin(), L.end());
    long long ans = 0;   // stays 0 if even 1 cm pieces are too few
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = piecesUpTo(L, mid, k);   // viz: probe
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

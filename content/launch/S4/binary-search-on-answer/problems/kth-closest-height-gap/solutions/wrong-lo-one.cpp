#include <bits/stdc++.h>
using namespace std;

// Mistake: starts the search at lo = 1, thinking a gap is at least 1. 2 poles of the same height
// have gap 0, so when the k-th gap is 0 the search still answers 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> h(n);
    for (auto& v : h) cin >> v;
    sort(h.begin(), h.end());
    long long lo = 1, hi = max(1LL, h[n - 1] - h[0]), ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long total = 0;
        size_t i = 0;
        for (size_t j = 0; j < h.size(); j++) {
            while (h[j] - h[i] > mid) i++;
            total += (long long)(j - i);
            if (total >= k) break;
        }
        if (total >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

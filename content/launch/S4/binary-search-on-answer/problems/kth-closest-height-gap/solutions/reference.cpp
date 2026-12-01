#include <bits/stdc++.h>
using namespace std;

// Two pointers on the sorted heights: for each j, i is the first pole with h[j] - h[i] <= x,
// so the poles i..j-1 each make a pair with j whose gap is at most x. Stop once k pairs are found.
long long pairs_within(const vector<long long>& h, long long x, long long k) {
    long long total = 0;
    size_t i = 0;
    for (size_t j = 0; j < h.size(); j++) {
        while (h[j] - h[i] > x) i++;
        total += (long long)(j - i);
        if (total >= k) break;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> h(n);
    for (auto& v : h) cin >> v;
    sort(h.begin(), h.end());
    // First true: the smallest gap x with at least k pairs whose gap is <= x.
    long long lo = 0, hi = h[n - 1] - h[0];
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = pairs_within(h, mid, k);
        if (cnt >= k) {
            ans = mid;   // viz: enough
            hi = mid - 1;
        } else {
            lo = mid + 1;   // viz: too-few
        }
    }
    cout << ans << '\n';   // viz: answer
    return 0;
}

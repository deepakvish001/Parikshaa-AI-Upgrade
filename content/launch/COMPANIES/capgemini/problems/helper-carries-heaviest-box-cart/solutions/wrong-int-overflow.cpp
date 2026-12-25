#include <bits/stdc++.h>
using namespace std;

// w holds the weights in line order, k is the most trips allowed,
// h is the heaviest box the helper can carry.
long long minCartLimit(const vector<long long>& w, int k, long long h) {
    long long low = 0, high = 0;
    int sum32 = 0;
    for (long long x : w) sum32 = (int)((unsigned)sum32 + (unsigned)x);
    high = sum32;
    for (long long x : w)
        if (x > h) low = max(low, x);  // too heavy for the helper: it rides
    while (low < high) {
        long long mid = (low + high) / 2;
        int trips = 1;
        long long total = 0, top = 0;
        for (long long x : w) {
            total += x;
            if (x <= h && x > top) top = x;
            if (total - top > mid) {
                trips++;
                total = x;
                top = x <= h ? x : 0;
            }
        }
        if (trips <= k) high = mid;  // viz: fits
        else low = mid + 1;  // viz: small
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long h;
    cin >> n >> k >> h;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << minCartLimit(w, k, h) << '\n';
    return 0;
}

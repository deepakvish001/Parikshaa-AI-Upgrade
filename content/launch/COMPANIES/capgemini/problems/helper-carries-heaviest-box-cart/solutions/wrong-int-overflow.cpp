#include <bits/stdc++.h>
using namespace std;

// w holds the weights in line order, k is the most trips allowed.
long long minCartLimit(const vector<long long>& w, int k) {
    long long low = 0, high = 0;
    int sum32 = 0;
    for (long long x : w) sum32 = (int)((unsigned)sum32 + (unsigned)x);
    high = sum32;
    while (low < high) {
        long long mid = (low + high) / 2;
        int trips = 1;
        long long total = 0, top = 0;
        for (long long x : w) {
            total += x;
            if (x > top) top = x;
            if (total - top > mid) {
                trips++;
                total = top = x;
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
    cin >> n >> k;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << minCartLimit(w, k) << '\n';
    return 0;
}

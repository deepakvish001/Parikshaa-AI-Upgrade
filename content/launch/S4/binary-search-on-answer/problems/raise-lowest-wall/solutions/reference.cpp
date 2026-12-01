#include <bits/stdc++.h>
using namespace std;

// Bags needed to lift every section below x up to x, stopping as soon as the total passes B:
// it then stays below B + 10^18 + 10^9, inside long long.
long long bagsNeededUpTo(const vector<long long>& h, long long x, long long B) {
    long long need = 0;
    for (long long v : h) {
        if (v < x) {
            need += x - v;
            if (need > B) return need;
        }
    }
    return need;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long B;
    cin >> n >> B;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    // "last true": the largest x with bagsNeededUpTo(x) <= B
    long long low = *min_element(h.begin(), h.end());
    long long lo = low, hi = low + B;   // at most 10^9 + 10^18
    long long ans = low;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long need = bagsNeededUpTo(h, mid, B);   // viz: probe
        if (need <= B) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

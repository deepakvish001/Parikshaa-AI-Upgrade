#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    // hi = best block that ends at shop i, lo = worst block that ends at shop i
    // bestHi = best straight block so far, bestLo = worst straight block so far
    long long total = v[0];
    long long hi = v[0], lo = v[0], bestHi = v[0], bestLo = v[0];
    for (int i = 1; i < n; i++) {
        hi = std::max(v[i], hi + v[i]);   // start fresh at shop i, or extend
        lo = std::min(v[i], lo + v[i]);
        bestHi = std::max(bestHi, hi);
        bestLo = std::min(bestLo, lo);
        total += v[i];   // viz: shop
    }
    long long ans;
    if (bestHi < 0) {
        ans = bestHi;   // every shop loses: total - bestLo would be the empty block
    } else {
        ans = std::max(bestHi, total - bestLo);   // a wrapped block = the ring minus the worst straight block
    }
    cout << ans << '\n';   // viz: pick
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Bug: takes a "safe" hi = 2 * 10^18 and adds every T / t[i] with no cap. At mid near 10^18,
// 10 or more fast machines push the sum past 2^63 - 1: signed overflow, undefined behaviour,
// in practice a wrapped (often negative) count, and the check wrongly says "not enough".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long P;
    cin >> n >> P;
    vector<long long> t(n);
    for (auto& x : t) cin >> x;
    long long lo = 1, hi = 2000000000000000000LL, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long got = 0;
        for (long long x : t) got += mid / x;
        if (got >= P) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}

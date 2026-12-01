#include <bits/stdc++.h>
using namespace std;

// floor(sqrt(x)) for 0 <= x <= 10^18, exactly. The floating-point guess can be off by 1 near
// 10^18, so it is corrected with exact integer squares (s + 1 <= 10^9 + 1, so no overflow).
long long isqrtExact(long long x) {
    long long s = (long long)sqrtl((long double)x);
    while (s > 0 && s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        // Only perfect squares have an odd number of divisors.
        long long hi = isqrtExact(r);  // viz: hi
        long long lo = isqrtExact(l - 1);  // viz: lo
        long long ans = hi - lo;
        out += to_string(ans) + "\n";  // viz: answer
    }
    cout << out;
    return 0;
}

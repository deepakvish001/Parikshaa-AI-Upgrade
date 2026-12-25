#include <bits/stdc++.h>
using namespace std;

// Return {p, q}: the probability of exactly one duty.
pair<long long, long long> oneDuty(long long L, long long R, long long a, long long b) {
    long long bothStep = max(1LL, (long long)(int)((unsigned)(a / __gcd(a, b)) * (unsigned)b));
    auto upto = [&](long long m) {
        long long water = m / a;  // viz: water
        long long gate = m / b;  // viz: gate
        long long both = m / bothStep;  // viz: both
        return water + gate - 2 * both;
    };
    long long good = upto(R) - upto(L - 1);
    long long total = R - L + 1;
    long long g = __gcd(good, total);
    return {good / g, total / g};
}

int main() {
    long long L, R, a, b;
    cin >> L >> R >> a >> b;
    auto [p, q] = oneDuty(L, R, a, b);
    cout << p << ' ' << q << '\n';
    return 0;
}

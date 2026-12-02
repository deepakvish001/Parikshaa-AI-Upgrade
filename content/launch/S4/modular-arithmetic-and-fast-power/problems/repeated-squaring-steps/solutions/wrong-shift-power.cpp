#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power_mod(long long base, long long exp, long long m) {
    long long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if (exp & 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

// Bug: builds 2^k as the shift 1LL << k before taking it mod M - 1. A shift by 63 or more is
// undefined behaviour in C++ (on x86 the count wraps to k mod 64), so any k >= 63 gives garbage.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x, k;
        cin >> x >> k;
        long long b = x % MOD;
        long long e = (1LL << k) % (MOD - 1);
        long long ans = (b == 0) ? 0 : power_mod(b, e, MOD);
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

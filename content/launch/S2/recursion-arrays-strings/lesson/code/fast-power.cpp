#include <bits/stdc++.h>
using namespace std;

// b^e by halving e: about log2(e) calls deep.
long long fastPow(long long b, long long e) {
    if (e == 0) return 1;
    long long half = fastPow(b, e / 2);      // ONE call, used twice
    if (e % 2 == 0) return half * half;
    return half * half * b;
}

// The same, with every product taken % m (m below about 3·10^9 keeps it in 64-bit).
long long powMod(long long b, long long e, long long m) {
    if (e == 0) return 1 % m;
    long long half = powMod(b, e / 2, m);
    long long sq = half * half % m;
    return e % 2 == 0 ? sq : sq * (b % m) % m;
}

int main() {
    cout << "2^10 = " << fastPow(2, 10) << '\n';
    cout << "2^62 = " << fastPow(2, 62) << '\n';
    cout << "2^1000000000 mod 1000000007 = " << powMod(2, 1000000000, 1000000007) << '\n';
    return 0;
}

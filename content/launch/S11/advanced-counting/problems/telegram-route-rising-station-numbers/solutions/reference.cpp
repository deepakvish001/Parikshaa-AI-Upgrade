#include <bits/stdc++.h>
using namespace std;

// Return the number of good wiring plans for one telegram, modulo 1000000007.
long long risingPlans(long long n, long long s, long long t) {
    const long long mod = 1000000007LL;
    auto power = [&](long long b, long long e) {
        e = ((e % (mod - 1)) + (mod - 1)) % (mod - 1);
        long long r = 1;
        b %= mod;
        while (e > 0) {
            if (e & 1) r = r * b % mod;
            b = b * b % mod;
            e >>= 1;
        }
        return r;
    };
    long long m = t - s - 1;
    long long base = power(n, n - 3 - m);
    long long step = power(n + 1, m - 1);
    return base * step % mod * ((2 * n + 2 + m) % mod) % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int q;
    cin >> n >> q;
    for (int i = 0; i < q; i++) {
        long long s, t;
        cin >> s >> t;
        cout << risingPlans(n, s, t) << '\n';  // viz: ask
    }
    return 0;
}

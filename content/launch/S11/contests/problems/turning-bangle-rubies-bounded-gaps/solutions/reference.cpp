#include <bits/stdc++.h>
using namespace std;

// Return the number of designs modulo 998244353.
long long countBangles(int n, int m, int a, int b) {
    const long long mod = 998244353;
    auto power = [&](long long x, long long e) {
        long long r = 1;
        for (; e; e >>= 1, x = x * x % mod)
            if (e & 1) r = r * x % mod;
        return r;
    };
    vector<long long> fact(n + 1, 1), inverse(n + 1, 1);
    for (int i = 2; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    inverse[n] = power(fact[n], mod - 2);
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % mod;
    auto choose = [&](long long x, long long y) { return fact[x] * inverse[y] % mod * inverse[x - y] % mod; };
    long long total = 0, width = b - a + 1;
    for (int d = 1; d <= m; d++) {
        if (m % d || n % d) continue;
        long long parts = m / d;
        long long spare = n / d - parts - parts * a;
        if (spare < 0) continue;
        int phi = d, rest = d;
        for (int p = 2; p * p <= rest; p++) {
            if (rest % p == 0) {
                phi -= phi / p;
                while (rest % p == 0) rest /= p;
            }
        }
        if (rest > 1) phi -= phi / rest;
        long long ways = 0;
        for (long long j = 0; j <= min(parts, spare / width); j++) {
            long long term = choose(parts, j) * choose(spare - j * width + parts - 1, parts - 1) % mod;  // viz: term
            ways = (ways + (j & 1 ? mod - term : term)) % mod;
        }
        total = (total + phi * ways) % mod;
    }
    return total * power(m, mod - 2) % mod;
}

int main() {
    int n, m, a, b;
    cin >> n >> m >> a >> b;
    cout << countBangles(n, m, a, b) << '\n';
    return 0;
}

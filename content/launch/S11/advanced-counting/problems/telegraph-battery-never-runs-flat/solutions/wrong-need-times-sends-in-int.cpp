#include <bits/stdc++.h>
using namespace std;

int countDays(long long s, long long a, long long b, long long k) {
    const long long mod = 1000000007;
    long long end = s + a - (long long)(int)((unsigned)k * (unsigned)b);
    if (end > s + a) return 0;
    if (end < 0) return 0;
    long long n = a + b;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        fact[i] = fact[i - 1] * i % mod;  // viz: fact
    }
    long long base = fact[n], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = r;
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    long long good = fact[n] * inv[a] % mod * inv[b] % mod;
    for (long long j = 0; j <= b && end + 1 + j * k <= a; j++) {
        long long length = end + 1 + j * (k + 1);
        long long first = (end + 1) * fact[length - 1] % mod * inv[j] % mod * inv[length - j] % mod;
        long long rest = fact[n - length] * inv[b - j] % mod * inv[n - length - b + j] % mod;
        good = (good - first * rest % mod + mod) % mod;  // viz: bad
    }
    return (int)good;
}

int main() {
    long long s, a, b, k;
    cin >> s >> a >> b >> k;
    cout << countDays(s, a, b, k) << '\n';
    return 0;
}

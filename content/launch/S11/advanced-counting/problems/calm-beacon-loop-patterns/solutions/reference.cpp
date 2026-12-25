#include <bits/stdc++.h>
using namespace std;

long long phi(long long x) {
    long long result = x;
    for (long long p = 2; p * p <= x; p++) {
        if (x % p == 0) {
            while (x % p == 0) x /= p;
            result -= result / p;
        }
    }
    if (x > 1) result -= result / x;
    return result;
}

int countPatterns(int n, int h) {
    const long long mod = 1000000007;
    if (n % 2) return 0;
    auto power = [&](long long b, long long e) {
        long long r = 1;
        while (e > 0) {
            if (e & 1) r = r * b % mod;
            b = b * b % mod;
            e >>= 1;
        }
        return r;
    };
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    inv[n] = power(fact[n], mod - 2);
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    long long total = 0;
    for (int size = 2; size <= n; size += 2) {
        if (n % size) continue;
        long long inside = 0;
        for (int side = 0; side < 2; side++) {
            int period = h + 2 - side;
            long long part = 0;
            for (long long j = (size / 2) % period; j <= size; j += period) {
                part = (part + inv[j] * inv[size - j]) % mod;  // viz: pick
            }
            long long weighted = part * period % mod;
            inside = (inside + (side ? mod - weighted : weighted)) % mod;
        }
        total = (total + phi(n / size) * fact[size] % mod * inside) % mod;  // viz: size
    }
    return (int)(total * power(n, mod - 2) % mod);
}

int main() {
    int n, h;
    cin >> n >> h;
    cout << countPatterns(n, h) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

static long long powMod(long long base, long long e) {
    const long long M = 1000000007;
    long long r = 1;
    base %= M;
    while (e > 0) {
        if (e & 1) r = r * base % M;
        base = base * base % M;
        e >>= 1;
    }
    return r;
}

// Return the number of different wheels modulo 1000000007.
long long countWheels(int n, int k) {
    const long long mod = 1000000007;
    if (k > n) return 0;
    vector<long long> choose(k + 1, 1), inv(k + 1, 1);
    for (int i = 2; i <= k; i++) inv[i] = mod - (mod / i) * inv[mod % i] % mod;
    for (int i = 1; i <= k; i++) choose[i] = choose[i - 1] * (k - i + 1) % mod * inv[i] % mod;
    vector<int> divisors;
    for (int d = 1; (long long)d * d <= n; d++) {
        if (n % d == 0) {
            divisors.push_back(d);
            if (d != n / d) divisors.push_back(n / d);
        }
    }
    auto phi = [](int x) {
        int result = x;
        for (int p = 2; (long long)p * p <= x; p++) {
            if (x % p == 0) {
                while (x % p == 0) x /= p;
                result -= result / p;
            }
        }
        if (x > 1) result -= result / x;
        return result;
    };
    long long total = 0;
    for (int length : divisors) {
        long long ring = 0;
        for (int j = 1; j <= k; j++) {
            long long here = (powMod(j - 1, length) + (length % 2 ? mod + 1 - j : j - 1)) % mod;
            long long term = choose[j] * here % mod;
            ring = (ring + ((k - j) % 2 ? mod - term : term)) % mod;
        }
        total = (total + (long long)(n / length) * ring) % mod;  // viz: turn
    }
    return total * powMod(n, mod - 2) % mod;
}

int main() {
    int n, k;
    cin >> n >> k;
    cout << countWheels(n, k) << '\n';
    return 0;
}

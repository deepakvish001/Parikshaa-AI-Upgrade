#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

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

long long countLoops(long long n, long long k) {
    vector<long long> lengths;
    for (long long d = 1; d * d <= n; d++) {
        if (n % d == 0) {
            lengths.push_back(d);
            if (d * d != n) lengths.push_back(n / d);
        }
    }
    sort(lengths.begin(), lengths.end());
    long long total = 0;
    for (long long ring : lengths) {
        long long shifts = __gcd(ring, k);
        total = (total + phi(ring) * shifts % MOD * power(k % MOD, n / ring)) % MOD;  // viz: ring
    }
    return total * power(n % MOD * (k % MOD) % MOD, MOD - 2) % MOD;  // viz: avg
}

int main() {
    long long n, k;
    cin >> n >> k;
    cout << countLoops(n, k) << '\n';
    return 0;
}

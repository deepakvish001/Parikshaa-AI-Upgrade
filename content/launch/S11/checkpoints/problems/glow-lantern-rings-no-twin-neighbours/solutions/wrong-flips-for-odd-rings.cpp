#include <bits/stdc++.h>
using namespace std;

static const long long MOD = 1000000007;

static long long power(long long x, long long e) {
    long long out = 1;
    for (x %= MOD; e > 0; e >>= 1) {
        if (e & 1) out = out * x % MOD;
        x = x * x % MOD;
    }
    return out;
}
// Return the number of designs for n lanterns and k colours, modulo 1000000007.
long long lanternRings(int n, int k) {
    vector<int> primes;
    int left = n;
    for (int p = 2; (long long)p * p <= left; p++) {
        if (left % p) continue;
        primes.push_back(p);
        while (left % p == 0) left /= p;
    }
    if (left > 1) primes.push_back(left);
    long long total = 0;
    for (int i = 1; (long long)i * i <= n; i++) {
        if (n % i) continue;
        for (int d : {i, n / i}) {
            int m = n / d;
            for (int q : primes)
                if (m % q == 0) m -= m / q;
            long long fixedRings = (power(k - 1, d) + (d % 2 == 0 ? k - 1 : MOD - (k - 1))) % MOD;
            total = (total + m * fixedRings) % MOD;  // viz: turn
            if (i == n / i) break;
        }
    }
    total = (total + (long long)(n % 2 == 0 ? n / 2 : n) * k % MOD * power(k - 1, n / 2)) % MOD;
    return total * power(2LL * n, MOD - 2) % MOD;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        cout << lanternRings(n, k) << '\n';
    }
    return 0;
}

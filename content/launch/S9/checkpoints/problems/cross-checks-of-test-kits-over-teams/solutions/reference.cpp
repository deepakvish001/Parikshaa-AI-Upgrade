#include <bits/stdc++.h>
using namespace std;

long long totalChecks(int n, int k) {
    const long long mod = 1000000007;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1), pick(n + 1, 0);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, result = 1;
    while (e > 0) {
        if (e & 1) result = result * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = result;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    for (int m = k; m <= n; m++) pick[m] = fact[m] * inv[k] % mod * inv[m - k] % mod;
    vector<char> composite(n + 1, 0);
    vector<int> primes;
    for (int i = 2; i <= n; i++) {
        if (composite[i]) continue;
        primes.push_back(i);
        for (long long j = 1LL * i * i; j <= n; j += i) composite[j] = 1;
    }
    long long every = pick[n], total = 0;
    for (size_t i = 0; i < primes.size(); i++) {
        int a = n / primes[i];
        total = (total + every - pick[n - a] + mod) % mod;  // viz: one
        long long both = 0;
        for (size_t j = i + 1; j < primes.size(); j++) {
            int q = primes[j], b = n / q;
            both = (both + every - pick[n - a] - pick[n - b] + pick[n - a - b + a / q] + 2 * mod) % mod;  // viz: two
        }
        total = (total + 2 * both) % mod;
    }
    return total;
}

int main() {
    int n, k;
    cin >> n >> k;
    cout << totalChecks(n, k) << '\n';
    return 0;
}

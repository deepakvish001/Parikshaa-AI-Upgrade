#include <bits/stdc++.h>
using namespace std;

// Return the sum of the largest free run over all choices, modulo 1000000007.
long long gapTotal(int n, int k) {
    const long long mod = 1000000007;
    vector<long long> fact(n + 2, 1), inv(n + 2, 1);
    for (int i = 1; i <= n + 1; i++) fact[i] = (int)((unsigned)fact[i - 1] * (unsigned)i) % mod;
    long long base = fact[n + 1];
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) inv[n + 1] = inv[n + 1] * base % mod;
        base = base * base % mod;
    }
    for (int i = n + 1; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    int spare = n - k;
    long long every = fact[n] * inv[k] % mod * inv[spare] % mod;
    long long total = 0;
    for (int limit = 0; limit < spare; limit++) {
        long long fit = 0;
        for (int j = 0; j <= k + 1; j++) {
            long long rest = spare - (long long)j * (limit + 1);
            if (rest < 0) break;
            long long term = fact[k + 1] * inv[j] % mod * inv[k + 1 - j] % mod * fact[rest + k] % mod * inv[rest] % mod * inv[k] % mod;
            fit = (fit + (j & 1 ? mod - term : term)) % mod;  // viz: term
        }
        total = (total + every - fit + mod) % mod;
    }
    return total;
}

int main() {
    int n, k;
    cin >> n >> k;
    cout << gapTotal(n, k) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// base^exp mod MOD by binary exponentiation. base < MOD after the first line, so every product
// is below about 1.000000014 * 10^18, which fits in long long (up to about 9.22 * 10^18).
long long power_mod(long long base, long long exp) {
    long long result = 1;
    base %= MOD;
    while (exp > 0) {
        if (exp & 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    long long cnt = 1, total = 1;   // number and sum of divisors, modulo MOD
    for (int i = 0; i < m; i++) {
        long long p, e;
        cin >> p >> e;
        cnt = cnt * ((e + 1) % MOD) % MOD;               // viz: count
        long long b = p % MOD;                           // reduce p before any multiply
        long long term;
        if (b == 1) {
            term = (e + 1) % MOD;                        // e + 1 terms, each 1 modulo MOD
        } else {
            long long top = (power_mod(b, e + 1) - 1 + MOD) % MOD;
            long long inv = power_mod((b - 1 + MOD) % MOD, MOD - 2);   // Fermat inverse of b - 1
            term = top * inv % MOD;
        }
        total = total * term % MOD;                      // viz: sum
    }
    cout << cnt << '\n' << total << '\n';
    return 0;
}

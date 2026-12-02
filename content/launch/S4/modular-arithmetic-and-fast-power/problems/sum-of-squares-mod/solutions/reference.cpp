#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// a^e mod MOD by repeated squaring. a and the result stay below MOD, so each product is below 10^18 + small.
long long power_mod(long long a, long long e) {
    long long result = 1;
    a %= MOD;
    while (e > 0) {
        if (e & 1) result = result * a % MOD;
        a = a * a % MOD;
        e >>= 1;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    // 6 * inv6 leaves 1 mod MOD. MOD is prime, so by Fermat inv6 = 6^(MOD - 2) mod MOD = 166666668.
    long long inv6 = power_mod(6, MOD - 2);
    string out;
    for (int i = 0; i < q; i++) {
        long long n;
        cin >> n;
        // Reduce first: the 3 factors n, n + 1, 2n + 1 taken mod MOD, each below MOD.
        long long a = n % MOD;
        long long b = (a + 1) % MOD;
        long long c = (2 * a + 1) % MOD;  // viz: reduce
        // Every product below is of 2 numbers below MOD, so it stays below about 10^18.
        long long s = a * b % MOD * c % MOD * inv6 % MOD;  // viz: answer
        out += to_string(s);
        out += '\n';
    }
    cout << out;
    return 0;
}

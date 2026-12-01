#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// x^10 mod MOD with 3 squarings and 1 multiplication: x^10 = x^8 * x^2.
long long tenth_power(long long x) {
    long long x2 = x * x % MOD;
    long long x4 = x2 * x2 % MOD;
    long long x8 = x4 * x4 % MOD;
    return x8 * x2 % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        long long a;
        string b;
        cin >> a >> b;
        a %= MOD;
        // pw[d] = a^d mod MOD for every digit d, so a^d costs 1 lookup.
        long long pw[10];
        pw[0] = 1;
        for (int d = 1; d < 10; d++) pw[d] = pw[d - 1] * a % MOD;
        // Horner on the digits: if r = a^p, then a^(10p + d) = r^10 * a^d.
        // r and pw[d] are below MOD, so every product stays below about 10^18.
        long long r = 1;
        for (char ch : b) {
            int d = ch - '0';
            r = tenth_power(r) * pw[d] % MOD;  // viz: digit
        }
        cout << r << "\n";  // viz: answer
    }
    return 0;
}

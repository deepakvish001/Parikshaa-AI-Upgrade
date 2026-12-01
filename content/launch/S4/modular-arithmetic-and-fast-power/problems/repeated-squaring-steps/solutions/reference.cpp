#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// base^exp mod m by binary exponentiation. base < m <= 1000000007, so every product is below
// about 1.000000014 * 10^18, which fits in long long (up to about 9.22 * 10^18).
long long power_mod(long long base, long long exp, long long m) {
    long long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if (exp & 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x, k;
        cin >> x >> k;
        long long b = x % MOD;                         // the side, reduced: reduce x first
        long long e = power_mod(2, k, MOD - 1);        // viz: reduce
        // k rounds give b^(2^k); for b != 0 the power 2^k shrinks mod M - 1 (Fermat)
        long long ans = (b == 0) ? 0 : power_mod(b, e, MOD);
        out += to_string(ans);                         // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}

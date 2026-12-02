#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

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
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n, r;
        cin >> n >> r;
        r = min(r, n - r);
        // Slow: n (n-1) ... (n-r+1) / r! built again for every query, up to 5 * 10^5 terms each
        long long num = 1, den = 1;
        for (long long i = 0; i < r; i++) {
            num = num * ((n - i) % MOD) % MOD;
            den = den * ((i + 1) % MOD) % MOD;
        }
        long long ans = num * power_mod(den, MOD - 2) % MOD;
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

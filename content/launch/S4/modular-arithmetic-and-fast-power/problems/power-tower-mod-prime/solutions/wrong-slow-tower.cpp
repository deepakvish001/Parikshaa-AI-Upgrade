#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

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
        long long a, b, c;
        cin >> a >> b >> c;
        long long base = a % MOD;
        long long ans;
        if (base == 0) {
            ans = (b == 0 && c > 0) ? 1 : 0;
        } else {
            // Slow: b^c mod (MOD - 1) by c multiplications, up to 10^9 steps per query
            long long e = 1;
            for (long long i = 0; i < c; i++) e = e * b % (MOD - 1);
            ans = power_mod(base, e, MOD);
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

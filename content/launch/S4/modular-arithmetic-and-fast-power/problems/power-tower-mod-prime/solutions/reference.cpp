#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// base^exp mod m, iterative. base and result stay below m <= MOD, so each product is below 2^60.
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
        long long base = a % MOD;   // reduce a first: a can be up to 10^18
        long long ans;
        if (base == 0) {
            // 0 to the power b^c: 1 when b^c = 0 (b = 0 and c >= 1), else 0
            ans = (b == 0 && c > 0) ? 1 : 0;   // viz: zero
        } else {
            // Fermat: base^(MOD - 1) = 1, so only b^c mod (MOD - 1) matters
            long long e = power_mod(b, c, MOD - 1);   // viz: exp
            ans = power_mod(base, e, MOD);   // viz: ans
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

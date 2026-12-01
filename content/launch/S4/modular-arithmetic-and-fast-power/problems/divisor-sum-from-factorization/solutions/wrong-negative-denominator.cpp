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

// Bug: inverts b - 1 without adding MOD first. For the prime p = 1000000007, b = 0 and b - 1 = -1;
// C++ % keeps the sign, so the "inverse" is -1 and the sum comes out negative.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    long long cnt = 1, total = 1;
    for (int i = 0; i < m; i++) {
        long long p, e;
        cin >> p >> e;
        cnt = cnt * ((e + 1) % MOD) % MOD;
        long long b = p % MOD, term;
        if (b == 1) {
            term = (e + 1) % MOD;
        } else {
            long long top = (power_mod(b, e + 1) - 1 + MOD) % MOD;
            term = top * power_mod(b - 1, MOD - 2) % MOD;
        }
        total = total * term % MOD;
    }
    cout << cnt << '\n' << total << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// base^e mod MOD. base and result stay below MOD < 2^30, so every product is below 2^60.
long long power_mod(long long base, long long e) {
    long long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e % 2 == 1) result = result * base % MOD;
        base = base * base % MOD;
        e /= 2;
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
        long long r, n;
        cin >> r >> n;
        long long rm = r % MOD;  // r can be 10^18: reduce it before anything else
        long long ans;
        if (rm == 1) {
            ans = (n + 1) % MOD;  // viz: special
        } else {
            long long pw = power_mod(rm, n + 1);  // viz: power
            long long inv = power_mod(rm - 1 + MOD, MOD - 2);  // viz: inverse
            ans = (pw - 1 + MOD) % MOD * inv % MOD;  // viz: answer
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

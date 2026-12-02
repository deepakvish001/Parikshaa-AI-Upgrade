#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;  // an integer literal, not 1e9 + 7

// base^e mod MOD. base and result stay below MOD < 2^30, so each product is below 2^60.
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
        long long n;
        cin >> n;
        long long total = power_mod(26, n);  // viz: total
        long long novowel = power_mod(21, n);  // viz: novowel
        // total - novowel can be negative; + MOD keeps it in 0..2 * MOD - 2 before the %.
        long long ans = (total - novowel + MOD) % MOD;  // viz: answer
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

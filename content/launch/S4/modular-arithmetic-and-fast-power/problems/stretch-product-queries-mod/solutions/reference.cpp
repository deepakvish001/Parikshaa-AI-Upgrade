#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// base^exp mod MOD by binary exponentiation; base < MOD, so every product is below about
// 1.000000014 * 10^18, which fits in long long (up to about 9.22 * 10^18).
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
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1, 0);   // a[1..n]; every code is from 1 to MOD - 1
    for (int i = 1; i <= n; i++) cin >> a[i];
    // pre[i] = a[1] * ... * a[i] mod MOD, with pre[0] = 1
    vector<long long> pre(n + 1, 1), ipre(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        pre[i] = pre[i - 1] * a[i] % MOD;          // viz: prefix
    }
    // ipre[i] = the inverse of pre[i]: 1 Fermat inverse for pre[n], then walk back
    ipre[n] = power_mod(pre[n], MOD - 2);
    for (int i = n; i >= 1; i--) {
        ipre[i - 1] = ipre[i] * a[i] % MOD;        // viz: inv
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long ans = pre[r] * ipre[l - 1] % MOD;
        out += to_string(ans);                     // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}

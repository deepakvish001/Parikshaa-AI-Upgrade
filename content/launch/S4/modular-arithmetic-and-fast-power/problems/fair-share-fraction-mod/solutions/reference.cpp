#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// base^exp mod MOD, iterative; base and result stay below MOD, so each product is below 2^60.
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
    vector<long long> a(n + 1, 0);   // a[1..n]; a[0] is not a farmer
    for (int i = 1; i <= n; i++) cin >> a[i];
    // pre[i] = (a[1] + ... + a[i]) mod MOD
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        pre[i] = (pre[i - 1] + a[i]) % MOD;   // viz: pre
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long length = r - l + 1;
        long long diff = ((pre[r] - pre[l - 1]) % MOD + MOD) % MOD;   // never negative
        // the inverse of length by Fermat: length^(MOD - 2)
        long long ans = diff * power_mod(length, MOD - 2) % MOD;   // viz: query
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

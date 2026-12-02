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
    int q;
    cin >> q;
    vector<int> qn(q), qr(q);
    int N = 0;   // the largest n asked; tables up to N are enough
    for (int k = 0; k < q; k++) {
        cin >> qn[k] >> qr[k];
        N = max(N, qn[k]);
    }
    // fact[i] = i! mod MOD
    vector<long long> fact(N + 1, 1), invfact(N + 1, 1);
    for (int i = 1; i <= N; i++) {
        fact[i] = fact[i - 1] * i % MOD;   // viz: fact
    }
    // invfact[i] = (i!)^(-1) mod MOD: 1 Fermat inverse at the top, then walk down
    invfact[N] = power_mod(fact[N], MOD - 2);   // viz: inv
    for (int i = N; i >= 1; i--) invfact[i - 1] = invfact[i] * i % MOD;   // (i-1)!^(-1) = i!^(-1) * i
    string out;
    for (int k = 0; k < q; k++) {
        int n = qn[k], r = qr[k];
        // C(n, r) = n! / (r! (n - r)!), with the mod after each multiplication
        long long ans = fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;   // viz: query
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

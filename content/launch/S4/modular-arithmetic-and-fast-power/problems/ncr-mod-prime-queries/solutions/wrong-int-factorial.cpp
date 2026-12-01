#include <bits/stdc++.h>
using namespace std;

const int MOD = 1000000007;

int power_mod(long long base, long long exp) {
    long long result = 1;
    base %= MOD;
    while (exp > 0) {
        if (exp & 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return (int)result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> qn(q), qr(q);
    int N = 0;
    for (int k = 0; k < q; k++) {
        cin >> qn[k] >> qr[k];
        N = max(N, qn[k]);
    }
    // Mistake: the tables are int, so fact[i - 1] * i is an int product and overflows past 2^31 - 1
    vector<int> fact(N + 1, 1), invfact(N + 1, 1);
    for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
    invfact[N] = power_mod(fact[N], MOD - 2);
    for (int i = N; i >= 1; i--) invfact[i - 1] = (long long)invfact[i] * i % MOD;
    string out;
    for (int k = 0; k < q; k++) {
        int n = qn[k], r = qr[k];
        long long ans = (long long)fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

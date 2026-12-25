#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

long long primeTeams(int k, vector<int>& a) {
    int n = a.size(), top = *max_element(a.begin(), a.end());
    vector<int> seen(top + 1, 0);
    for (int x : a) seen[x]++;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    vector<bool> composite(top + 1, false);
    for (int p = 2; p <= top; p++)
        if (!composite[p])
            for (int m = 2 * p; m <= top; m += p) composite[m] = true;
    vector<long long> exact(top + 1, 0);
    long long total = 0;
    for (int d = top; d > 1; d--) {
        int have = 0;
        long long bigger = 0;
        for (int m = d; m <= top; m += d) {
            have += seen[m];
            bigger += exact[m];
        }
        if (have < k) continue;
        long long ways = fact[have] * inv[k] % MOD * inv[have - k] % MOD;
        exact[d] = ((ways - bigger) % MOD + MOD) % MOD;  // viz: size
        if (!composite[d]) total = (total + exact[d]) % MOD;
    }
    return total;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    cout << primeTeams(k, a) << endl;
}

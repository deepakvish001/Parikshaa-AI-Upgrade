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

// Bug: answers pre[r] * ipre[l] instead of pre[r] * ipre[l - 1]. That divides by a[1..l], so
// the code of station l itself is left out of every answer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1, 0), pre(n + 1, 1), ipre(n + 1, 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] * a[i] % MOD;
    ipre[n] = power_mod(pre[n], MOD - 2);
    for (int i = n; i >= 1; i--) ipre[i - 1] = ipre[i] * a[i] % MOD;
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        out += to_string(pre[r] * ipre[l] % MOD);
        out += '\n';
    }
    cout << out;
    return 0;
}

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

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1, 0), pre(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 1; i <= n; i++) pre[i] = (pre[i - 1] + a[i]) % MOD;
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        // Mistake: pre[r] can be smaller than pre[l - 1] after the mod, and C++ % keeps the minus sign
        long long diff = (pre[r] - pre[l - 1]) % MOD;
        long long ans = diff * power_mod(r - l + 1, MOD - 2) % MOD;
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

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
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        // Slow: adds the amounts l..r again for every query, taking the mod at every step
        long long s = 0;
        for (int i = l; i <= r; i++) s = (s + a[i]) % MOD;
        long long ans = s * power_mod(r - l + 1, MOD - 2) % MOD;
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}

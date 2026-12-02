#include <bits/stdc++.h>
using namespace std;

// Mistake: uses r^n instead of r^(n+1) in the formula. (r^n - 1) / (r - 1) is 1 + r + ... + r^(n-1):
// it counts n terms and misses the last one, r^n.
const long long MOD = 1000000007;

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
    while (q--) {
        long long r, n;
        cin >> r >> n;
        long long rm = r % MOD, ans;
        if (rm == 1) {
            ans = (n + 1) % MOD;
        } else {
            long long pw = power_mod(rm, n);
            ans = (pw - 1 + MOD) % MOD * power_mod(rm - 1 + MOD, MOD - 2) % MOD;
        }
        cout << ans << "\n";
    }
    return 0;
}

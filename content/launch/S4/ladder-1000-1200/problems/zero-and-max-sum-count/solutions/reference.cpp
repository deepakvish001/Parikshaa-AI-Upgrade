#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        // Every switch is off for exactly 1 of the n students: n choices per switch, n^k lists.
        // n can be up to 10^18, so reduce it below MOD before any multiplication.
        long long base = n % MOD;  // viz: base
        long long e = k;
        long long ans = 1;
        while (e > 0) {
            if (e & 1) ans = ans * base % MOD;  // both factors < MOD, so the product < 1.1 * 10^18
            base = base * base % MOD;
            e >>= 1;  // viz: step
        }
        cout << ans << "\n";
    }
    return 0;
}

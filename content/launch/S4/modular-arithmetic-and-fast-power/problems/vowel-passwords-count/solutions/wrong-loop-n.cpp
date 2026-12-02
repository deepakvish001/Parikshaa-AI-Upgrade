#include <bits/stdc++.h>
using namespace std;

// Mistake: builds 26^n and 21^n by multiplying n times. Correct, but n can be 10^18.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007;
    int q;
    cin >> q;
    while (q--) {
        long long n;
        cin >> n;
        long long t = 1, s = 1;
        for (long long i = 0; i < n; i++) {
            t = t * 26 % MOD;
            s = s * 21 % MOD;
        }
        cout << (t - s + MOD) % MOD << "\n";
    }
    return 0;
}

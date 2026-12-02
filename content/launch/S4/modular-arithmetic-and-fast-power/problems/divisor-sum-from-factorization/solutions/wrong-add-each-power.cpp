#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// Correct but too slow: adds 1 + p + p^2 + ... + p^e 1 term at a time. With e up to 10^18,
// a single prime can need 10^18 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    long long cnt = 1, total = 1;
    for (int i = 0; i < m; i++) {
        long long p, e;
        cin >> p >> e;
        cnt = cnt * ((e + 1) % MOD) % MOD;
        long long b = p % MOD, s = 0, power = 1;
        for (long long j = 0; j <= e; j++) {
            s = (s + power) % MOD;
            power = power * b % MOD;
        }
        total = total * s % MOD;
    }
    cout << cnt << '\n' << total << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// Return the number of displays of n beads, modulo MOD.
long long countDisplays(int n, long long s, long long r) {
    long long half = (MOD + 1) / 2;
    long long hs = s * half % MOD, hr = r * half % MOD, both = (hs + hr) % MOD;
    vector<long long> ways(n + 5, 0);  // ways[m + 4] is the answer for m beads
    ways[4] = 1;
    for (long long m = 0; m < n; m++) {
        long long* w = &ways[m + 4];
        long long f2 = m * (m - 1) % MOD;
        long long f3 = m * (m - 1) * (m - 2);
        long long f4 = f3 * (m - 3) % MOD;
        f3 %= MOD;
        long long add = ((m + s) * w[0] + f2 * w[-1] % MOD + f3 * both % MOD * w[-3]) % MOD;
        long long take = (f2 * ((m + MOD - 2 + hs) % MOD) % MOD * w[-2] + f4 * hr % MOD * w[-4]) % MOD;
        w[1] = (add - take + MOD) % MOD;  // viz: next
    }
    return ways[n + 4];
}

int main() {
    long long n, s, r;
    cin >> n >> s >> r;
    cout << countDisplays(n, s, r) << '\n';
    return 0;
}

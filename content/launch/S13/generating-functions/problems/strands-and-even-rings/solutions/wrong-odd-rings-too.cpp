#include <bits/stdc++.h>
using namespace std;

int main() {
    const long long MOD = 998244353;
    long long n, s, r;
    cin >> n >> s >> r;
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    // rings of 4 or more beads: (r/2) x^3 / (1 - x)
    long long half = (MOD + 1) / 2, hs = s * half % MOD, hr = r * half % MOD;
    auto at = [&](long long m) { return m < 0 ? 0LL : ways[m]; };
    for (long long m = 0; m < n; m++) {
        long long f2 = m * (m - 1) % MOD, f3 = f2 * (m - 2) % MOD, f4 = f3 * (m - 3) % MOD;
        long long x = (2 * m + s) * at(m) % MOD;
        x += MOD - m * ((m - 1 + s) % MOD) % MOD * at(m - 1) % MOD;
        x += f2 * hs % MOD * at(m - 2) % MOD;
        x += f3 * hr % MOD * at(m - 3) % MOD;
        x += MOD - f4 * hr % MOD * at(m - 4) % MOD;
        ways[m + 1] = x % MOD;
    }
    cout << ways[n] << '\n';
}

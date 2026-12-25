#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Return the total prize of the winning tickets in [lo, hi], modulo MOD.
long long prizeTotal(long long lo, long long hi, int m) {
    static long long cnt[20][100], val[20][100];
    cnt[0][0] = 1;
    long long place = 1;
    for (int r = 1; r < 20; r++) {
        for (int t = 0; t < m; t++)
            for (int d = 0; d < 10; d++) {
                int u = ((t - d) % m + m) % m;
                cnt[r][t] = (cnt[r][t] + cnt[r - 1][u]) % MOD;
                val[r][t] = (val[r][t] + d * place % MOD * cnt[r - 1][u] + val[r - 1][u]) % MOD;
            }
        place = place * 10 % MOD;
    }
    auto upto = [&](long long n) {
        string digits = to_string(n);
        long long total = 0, front = 0;
        int used = 0, len = digits.size();
        for (int i = 0; i < len; i++) {
            int r = len - 1 - i;
            long long shift = 1;
            for (int j = 0; j < r; j++) shift = shift * 10 % MOD;
            for (int d = 0; d < digits[i] - '0'; d++) {
                int t = ((-used - d) % m + m) % m;
                total = (total + (front * 10 + d) % MOD * shift % MOD * cnt[r][t] + val[r][t]) % MOD;  // viz: block
            }
            front = (front * 10 + digits[i] - '0') % MOD;
            used += digits[i] - '0';
        }
        if (used % m == 0) total = (total + n % MOD) % MOD;
        return total;
    };
    return (upto(hi) - upto(lo - 1) + MOD) % MOD;
}

int main() {
    long long lo, hi;
    int m;
    cin >> lo >> hi >> m;
    cout << prizeTotal(lo, hi, m) << '\n';
    return 0;
}

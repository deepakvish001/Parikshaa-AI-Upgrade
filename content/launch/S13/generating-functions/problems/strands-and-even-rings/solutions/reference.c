#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* Returns the number of displays of n beads, modulo MOD. */
long long count_displays(int n, long long s, long long r) {
    long long half = (MOD + 1) / 2;
    long long hs = s * half % MOD, hr = r * half % MOD, both = (hs + hr) % MOD;
    long long* ways = (long long*)calloc(n + 5, sizeof(long long)); /* ways[m + 4]: the answer for m beads */
    ways[4] = 1;
    for (long long m = 0; m < n; m++) {
        long long f2 = m * (m - 1) % MOD;
        long long f3 = f2 * (m - 2) % MOD;
        long long f4 = f3 * (m - 3) % MOD;
        long long add = ((m + s) * ways[m + 4] + f2 * ways[m + 3] % MOD + f3 * both % MOD * ways[m + 1]) % MOD;
        long long take = (f2 * ((m + MOD - 2 + hs) % MOD) % MOD * ways[m + 2] + f4 * hr % MOD * ways[m]) % MOD;
        ways[m + 5] = (add - take + MOD) % MOD;
    }
    long long answer = ways[n + 4];
    free(ways);
    return answer;
}

int main(void) {
    int n;
    long long s, r;
    if (scanf("%d %lld %lld", &n, &s, &r) != 3) return 0;
    printf("%lld\n", count_displays(n, s, r));
    return 0;
}

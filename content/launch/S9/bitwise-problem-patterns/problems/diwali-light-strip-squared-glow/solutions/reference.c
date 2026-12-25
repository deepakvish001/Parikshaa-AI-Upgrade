#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the colour code of bulb i + 1. Return the total glow modulo 1000000007. */
long long glow_bill(int n, const int* a) {
    const long long MOD = 1000000007;
    static int prefix[100001];
    prefix[0] = 0;
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
    long long total = 0;
    for (int i = 0; i < 30; i++) {
        for (int j = i; j < 30; j++) {
            long long c[4] = {0, 0, 0, 0};
            for (int k = 0; k <= n; k++) c[((prefix[k] >> i) & 1) | (((prefix[k] >> j) & 1) << 1)]++;
            long long pairs = (c[0] * c[3] + c[1] * c[2]) % MOD;
            long long weight = (1LL << (i + j)) % MOD;
            if (i == j) total = (total + pairs * weight) % MOD;
            else total = (total + 2 * pairs % MOD * weight) % MOD;
        }
    }
    return total;
}

int main(void) {
    static int a[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", glow_bill(n, a));
    return 0;
}

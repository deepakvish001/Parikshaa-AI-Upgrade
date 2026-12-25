#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Counts the ordered ways to write N as a product of exactly k numbers, each at least 2, modulo 1000000007. */
long long course_plans(long long N, int k) {
    const long long mod = 1000000007;
    static long long choose[90][90];
    for (int a = 0; a < 90; a++) {
        choose[a][0] = 1;
        for (int b = 1; b <= a; b++) choose[a][b] = (choose[a - 1][b - 1] + choose[a - 1][b]) % mod;
    }
    int powers[64], kinds = 0;
    long long rest = N;
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p != 0) continue;
        int e = 0;
        while (rest % p == 0) {
            rest /= p;
            e++;
        }
        powers[kinds++] = e;
    }
    if (rest > 1) powers[kinds++] = 1;
    long long total = 0;
    for (int j = 1; j <= k; j++) {
        long long with_idle = 1;
        for (int i = 0; i < kinds; i++) with_idle = with_idle * choose[powers[i] + j - 1][powers[i]] % mod;
        long long term = choose[k][j] * with_idle % mod;
        total = (total + ((k - j) % 2 == 0 ? term : mod - term)) % mod;
    }
    return total;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long N;
        int k;
        if (scanf("%lld %d", &N, &k) != 2) return 0;
        printf("%lld\n", course_plans(N, k));
    }
    return 0;
}

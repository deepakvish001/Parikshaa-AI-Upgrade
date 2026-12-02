#include <stdio.h>

#define MOD 1000000007LL

/* The other way: divide the exact factors by 2 and 3 first, then take the remainder.
   Of n and n + 1 one is even; of n, n + 1 and 2n + 1 one is a multiple of 3. 2n + 1 is at most
   2 * 10^18 + 1, which still fits in a signed 64-bit integer (limit about 9.2 * 10^18). */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        long long n;
        scanf("%lld", &n);
        long long a = n, b = n + 1, c = 2 * n + 1;
        if (a % 2 == 0) a /= 2; else b /= 2;
        if (a % 3 == 0) a /= 3;
        else if (b % 3 == 0) b /= 3;
        else c /= 3;
        long long s = (a % MOD) * (b % MOD) % MOD * (c % MOD) % MOD;
        printf("%lld\n", s);
    }
    return 0;
}

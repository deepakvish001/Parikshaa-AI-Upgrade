#include <stdio.h>

int main(void) {
    long long n;                    /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    /* find the biggest power of 8 that is not more than n (for n = 0 it stays 1) */
    long long p = 1;
    while (p <= n / 8) {            /* same as p * 8 <= n, but p * 8 can never overflow */
        p = p * 8;
    }
    /* print the octal digits from the biggest place down to the place 1 */
    while (p > 0) {
        long long d = n / p;
        printf("%lld", d);
        n = n % p;
        p = p / 8;
    }
    printf("\n");
    return 0;
}

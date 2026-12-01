#include <stdio.h>

int main(void) {
    long long n;                    /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    /* find the biggest power of 2 that is not more than n (for n = 0 it stays 1) */
    long long p = 1;
    while (p <= n / 2) {            /* same as p * 2 <= n, but p * 2 can never overflow */
        p = p * 2;
    }
    /* print the binary digits from the biggest place down to the place 1 */
    while (p > 0) {
        long long d = n / p;
        printf("%lld", d);
        n = n % p;
        p = p / 2;
    }
    printf("\n");
    return 0;
}

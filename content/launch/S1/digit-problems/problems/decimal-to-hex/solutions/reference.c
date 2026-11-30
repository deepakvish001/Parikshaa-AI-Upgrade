#include <stdio.h>

int main(void) {
    long long n;                        /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    long long p = 1;
    while (p * 16 <= n) {               /* the biggest place value that is <= n */
        p = p * 16;
    }
    while (p > 0) {
        long long d = n / p;
        if (d < 10) printf("%lld", d);
        else putchar((char)('A' + d - 10));   /* 10 to 15 become A to F */
        n = n % p;
        p = p / 16;
    }
    printf("\n");
    return 0;
}

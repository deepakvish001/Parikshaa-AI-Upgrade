#include <stdio.h>

int main(void) {
    long long n;                /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    long long prod = 1;         /* up to 9^18, about 1.5 * 10^17: needs 64 bits too */
    while (n > 0) {
        long long d = n % 10;
        prod = prod * d;
        n = n / 10;
    }
    printf("%lld\n", prod);
    return 0;
}

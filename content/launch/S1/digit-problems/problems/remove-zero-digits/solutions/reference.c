#include <stdio.h>

int main(void) {
    long long n;                        /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    long long result = 0;               /* the new number, built from the right */
    long long place = 1;                /* where the next kept digit goes: 1, 10, 100, ... */
    while (n > 0) {
        long long d = n % 10;
        if (d != 0) {
            result = result + d * place;
            place = place * 10;
        }
        n = n / 10;
    }
    printf("%lld\n", result);
    return 0;
}

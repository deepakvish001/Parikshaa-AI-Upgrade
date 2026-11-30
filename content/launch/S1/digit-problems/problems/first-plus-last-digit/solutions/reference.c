#include <stdio.h>

int main(void) {
    long long n;                        /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    long long last = n % 10;
    while (n >= 10) {                   /* stop when only 1 digit is left */
        n = n / 10;
    }
    long long first = n;
    printf("%lld\n", first + last);
    return 0;
}

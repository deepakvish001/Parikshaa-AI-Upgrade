#include <stdio.h>

int main(void) {
    long long b, x;
    if (scanf("%lld %lld", &b, &x) != 2) return 0;
    long long value = 0;
    long long place = 1;            /* the last digit is worth 1, the next b, then b * b, ... */
    while (x > 0) {
        long long d = x % 10;
        value = value + d * place;
        place = place * b;          /* at most b^18 <= 10^18: still fits in 64 bits */
        x = x / 10;
    }
    printf("%lld\n", value);
    return 0;
}

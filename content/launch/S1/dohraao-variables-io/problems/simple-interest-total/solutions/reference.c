#include <stdio.h>

int main(void) {
    long long P, r, t;
    if (scanf("%lld %lld %lld", &P, &r, &t) != 3) return 0;
    long long interest = P * r * t / 100;     /* multiply first, in 64 bits, then cut */
    printf("%lld\n", interest);
    printf("%lld\n", P + interest);
    return 0;
}

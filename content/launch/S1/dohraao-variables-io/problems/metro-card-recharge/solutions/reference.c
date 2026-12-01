#include <stdio.h>

int main(void) {
    long long b;
    int k, r;
    if (scanf("%lld %d %d", &b, &k, &r) != 3) return 0;
    long long added = 1LL * k * r;     /* 1LL makes the multiply happen in 64-bit */
    printf("%lld\n", b + added);
    return 0;
}

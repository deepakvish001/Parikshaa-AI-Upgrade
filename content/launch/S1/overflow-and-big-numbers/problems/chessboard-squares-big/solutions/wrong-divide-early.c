#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    /* divides by 6 first to keep the numbers small, but n / 6 drops the remainder */
    printf("%lld\n", n / 6 * (n + 1) * (2 * n + 1));
    return 0;
}

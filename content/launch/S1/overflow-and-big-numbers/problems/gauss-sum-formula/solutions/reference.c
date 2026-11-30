#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long total = n * (n + 1) / 2;
    printf("%lld\n", total);
    return 0;
}

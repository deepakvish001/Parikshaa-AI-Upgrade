#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    long long s = a + b;
    long long avg = s / 2;
    printf("%lld\n", avg);
    return 0;
}

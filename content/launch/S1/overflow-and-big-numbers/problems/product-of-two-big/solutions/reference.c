#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    long long product = a * b;
    printf("%lld\n", product);
    return 0;
}

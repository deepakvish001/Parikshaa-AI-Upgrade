#include <stdio.h>

int main(void) {
    long long a, b, m;
    if (scanf("%lld %lld %lld", &a, &b, &m) != 3) return 0;
    long long product = a * b;
    long long code = product % m;
    printf("%lld\n", code);
    return 0;
}

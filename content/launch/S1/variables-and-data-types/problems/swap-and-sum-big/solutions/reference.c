#include <stdio.h>

int main(void) {
    long long p, q;
    if (scanf("%lld %lld", &p, &q) != 2) return 0;
    long long temp = p;
    p = q;
    q = temp;
    printf("%lld %lld\n", p, q);
    long long total = p + q;
    printf("%lld\n", total);
    return 0;
}

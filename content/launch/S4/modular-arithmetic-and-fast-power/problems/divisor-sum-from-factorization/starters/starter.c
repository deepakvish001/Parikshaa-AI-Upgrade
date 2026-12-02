#include <stdio.h>

#define MOD 1000000007LL

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    long long cnt = 0, total = 0;   /* TODO: the number and the sum of divisors, modulo MOD */
    for (int i = 0; i < m; i++) {
        long long p, e;
        scanf("%lld %lld", &p, &e);
        /* TODO: use the prime p and its exponent e */
    }
    printf("%lld\n%lld\n", cnt, total);
    return 0;
}

#include <stdio.h>

/* b^e % m for 0 <= b < m. Each call halves e, so the depth is about log2(e) + 2. */
long long fast_pow(long long b, long long e, long long m) {
    /* Base case: b^0 = 1, and 1 % m makes it 0 when m = 1. */
    if (e == 0) return 1 % m;
    /* Leap of faith: half = b^(e / 2) % m. Compute it ONCE, then square it. */
    long long half = fast_pow(b, e / 2, m);
    long long result = half * half % m;
    /* If e is odd, one more factor b is needed. */
    if (e % 2 == 1) result = result * b % m;
    return result;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long b, e, m;
        scanf("%lld %lld %lld", &b, &e, &m);
        /* Reduce b first: b can be 10^18, and result * b would overflow 64 bits. */
        b %= m;
        printf("%lld\n", fast_pow(b, e, m));
    }
    return 0;
}

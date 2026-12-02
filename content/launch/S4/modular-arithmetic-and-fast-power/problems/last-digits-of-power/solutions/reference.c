#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, b;
        int k;
        scanf("%lld %lld %d", &a, &b, &k);
        long long m = 1;
        for (int i = 0; i < k; i++) m *= 10; /* m = 10^k <= 10^9 */
        long long base = a % m;              /* a can be 10^18: reduce it first */
        long long result = 1 % m;            /* x^0 = 1, and 0^0 = 1 by the statement */
        long long e = b;
        while (e > 0) {
            /* result, base < 10^9, so every product is < 10^18 and fits in long long */
            if (e % 2 == 1) result = result * base % m;
            base = base * base % m;
            e /= 2;
        }
        printf("%0*lld\n", k, result); /* exactly k digits, leading zeros kept */
    }
    return 0;
}

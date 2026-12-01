#include <stdio.h>

#define MOD 1000000007LL

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    long long v = 0; /* the true value mod MOD, always in 0..MOD - 1 */
    for (int i = 0; i < q; i++) {
        char op;
        long long x; /* up to 10^18, fits in long long */
        scanf(" %c %lld", &op, &x);
        long long r = x % MOD; /* reduce x first: now 0 <= r < MOD */
        if (op == '+') {
            v = (v + r) % MOD;
        } else if (op == '-') {
            v = (v - r + MOD) % MOD;
        } else {
            v = v * r % MOD; /* both below MOD, so the product is below 1.0000001 * 10^18 */
        }
        printf("%lld\n", v);
    }
    return 0;
}

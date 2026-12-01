#include <stdio.h>

#define MOD 1000000007LL

/* b^e % MOD for 0 <= b < MOD, with one call per step of e. */
long long pow_mod(long long b, int e) {
    /* Base case: b^0 = 1. */
    if (e == 0) return 1;
    /* Leap of faith: pow_mod(b, e - 1) is b^(e - 1) % MOD. Multiply by b once more, then take %. */
    long long rest = pow_mod(b, e - 1);
    return b * rest % MOD;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long b;
        int e;
        scanf("%lld %d", &b, &e);
        /* Map a negative b into 0 .. MOD - 1 first: in C -2 % MOD is -2, so add MOD. */
        b = (b % MOD + MOD) % MOD;
        printf("%lld\n", pow_mod(b, e));
    }
    return 0;
}

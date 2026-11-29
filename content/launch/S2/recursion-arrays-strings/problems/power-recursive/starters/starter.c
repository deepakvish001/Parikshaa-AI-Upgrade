#include <stdio.h>

#define MOD 1000000007LL

/* Return b^e % MOD for 0 <= b < MOD, using recursion (no loop).
   Base case: e == 0. Recursive case: b * pow_mod(b, e - 1) % MOD. */
long long pow_mod(long long b, int e) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long b;
        int e;
        scanf("%lld %d", &b, &e);
        /* TODO: b can be negative. Map it into 0 .. MOD - 1 here, before the call. */
        printf("%lld\n", pow_mod(b, e));
    }
    return 0;
}

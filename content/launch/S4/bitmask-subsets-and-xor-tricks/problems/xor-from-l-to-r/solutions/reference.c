#include <stdio.h>

/* f(n) = 0 ^ 1 ^ ... ^ n, a cycle of length 4 in n mod 4. */
static long long xor_upto(long long n) {
    switch (n % 4) {
        case 0: return n;
        case 1: return 1;
        case 2: return n + 1;
        default: return 0;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int k = 0; k < q; k++) {
        long long l, r;
        scanf("%lld %lld", &l, &r);
        printf("%lld\n", xor_upto(r) ^ xor_upto(l - 1));
    }
    return 0;
}

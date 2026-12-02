#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Codes are up to 10^18 < 2^60: long long holds them and any XOR of them. */
    long long acc = 0;
    for (int k = 0; k < 2 * n + 1; k++) {
        long long v;
        scanf("%lld", &v);
        acc ^= v; /* codes in both lists cancel in pairs */
    }
    printf("%lld\n", acc);
    return 0;
}

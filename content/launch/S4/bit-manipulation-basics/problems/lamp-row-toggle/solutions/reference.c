#include <stdio.h>
#include <string.h>

int main(void) {
    long long x; /* below 2^63, so it fits in a signed 64-bit value */
    int q;
    if (scanf("%lld %d", &x, &q) != 2) return 0;
    for (int t = 0; t < q; t++) {
        char op[8];
        int i;
        scanf("%7s %d", op, &i);
        long long mask = 1LL << i; /* 1LL: a 64-bit 1 */
        if (strcmp(op, "set") == 0) x |= mask;
        else if (strcmp(op, "clear") == 0) x &= ~mask;
        else x ^= mask;
        printf("%lld\n", x);
    }
    return 0;
}

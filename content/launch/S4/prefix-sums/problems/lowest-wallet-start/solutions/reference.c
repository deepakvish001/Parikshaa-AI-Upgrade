#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* pre is the running total; it can reach -5 * 10^13, so it is long long.
       Before day 1 it is 0, and that start counts too: the wallet holds S, and S is at least 1. */
    long long pre = 0, low = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        pre += x;
        if (pre < low) low = pre;
    }
    /* The balance after day i is S + pre. We need S + low >= 1, so S = 1 - low. */
    printf("%lld\n", 1 - low);
    return 0;
}

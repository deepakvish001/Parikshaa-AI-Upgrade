#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest possible largest share. */
int fair_share(const int* bags, int n, int k) {
    static int total[1 << 12], best[1 << 12], now[1 << 12];
    int full = 1 << n;
    total[0] = 0;
    for (int mask = 1; mask < full; mask++) {
        total[mask] = total[mask & (mask - 1)] + bags[__builtin_ctz(mask)];
    }
    for (int mask = 0; mask < full; mask++) best[mask] = total[mask];
    for (int child = 1; child < k; child++) {
        for (int mask = 0; mask < full; mask++) {
            now[mask] = best[mask];
            for (int sub = mask; sub; sub = (sub - 1) & mask) {
                int part = total[sub] > best[mask ^ sub] ? total[sub] : best[mask ^ sub];
                if (part < now[mask]) now[mask] = part;
            }
        }
        for (int mask = 0; mask < full; mask++) best[mask] = now[mask];
    }
    return best[full - 1];
}

int main(void) {
    int n, k, bags[12];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &bags[i]);
    printf("%d\n", fair_share(bags, n, k));
    return 0;
}

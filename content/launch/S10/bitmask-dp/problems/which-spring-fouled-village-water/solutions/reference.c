#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Test k has yes price a[k], no price b[k] and group mask[k]. Returns the smallest sure cost, or -1. */
int cheapest_search(int n, int m, const int* a, const int* b, const int* mask) {
    static int cost[1 << 16];
    int far = 1000000000;
    for (int left = 1; left < (1 << n); left++) {
        int best = (left & (left - 1)) == 0 ? 0 : far;
        if (best != 0) {
            for (int k = 0; k < m; k++) {
                int yes = left & mask[k];
                if (yes == 0 || yes == left) continue;
                int u = a[k] + cost[yes], v = b[k] + cost[left ^ yes];
                int value = u > v ? u : v;
                if (value < best) best = value;
            }
        }
        cost[left] = best;
    }
    return cost[(1 << n) - 1] >= far ? -1 : cost[(1 << n) - 1];
}

int main(void) {
    int n, m, a[40], b[40], mask[40];
    char s[32];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int k = 0; k < m; k++) {
        scanf("%d %d %20s", &a[k], &b[k], s);
        mask[k] = 0;
        for (int i = 0; i < n; i++)
            if (s[i] == '1') mask[k] |= 1 << i;
    }
    printf("%d\n", cheapest_search(n, m, a, b, mask));
    return 0;
}

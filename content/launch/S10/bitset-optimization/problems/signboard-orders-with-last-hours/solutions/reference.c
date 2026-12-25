#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

static uint64_t reach[1000000 / 64 + 2];

static int by_last(const void* a, const void* b) {
    return ((const int*)a)[0] - ((const int*)b)[0];
}

/* orders[i][0] is the last hour d, orders[i][1] is the work t */
int busiest_hours(int n, int orders[][2]) {
    qsort(orders, n, sizeof(orders[0]), by_last);
    reach[0] = 1;
    for (int i = 0; i < n; i++) {
        int s = orders[i][1], room = orders[i][0] - s;
        if (room < 0) continue;
        int q = s / 64, r = s % 64, cut = room / 64;
        uint64_t keep = ~(uint64_t)0 >> (63 - room % 64);
        for (int w = orders[i][0] / 64; w >= q; w--) {
            int from = w - q;
            uint64_t v = 0;
            if (from <= cut) v = (from == cut ? reach[from] & keep : reach[from]) << r;
            if (r > 0 && from > 0 && from - 1 <= cut) {
                uint64_t low = from - 1 == cut ? reach[from - 1] & keep : reach[from - 1];
                v |= low >> (64 - r);
            }
            reach[w] |= v;
        }
    }
    int best = 1000000;
    while (!(reach[best / 64] >> (best % 64) & 1)) best--;
    return best;
}

int main(void) {
    static int orders[5000][2];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &orders[i][1], &orders[i][0]);
    printf("%d\n", busiest_hours(n, orders));
    return 0;
}

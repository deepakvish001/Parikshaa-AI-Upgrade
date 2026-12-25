#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* cost[i * w + j] is the patch price, -1 is a pillar. Returns the smallest total. */
int cheapest_cover(int h, int w, const int* cost) {
    static int a[1 << 10], b[1 << 10];
    int* best = a;
    int* nxt = b;
    int big = 1000000000, full = 1 << h;
    for (int m = 0; m < full; m++) best[m] = big;
    best[0] = 0;
    for (int j = 0; j < w; j++) {
        for (int i = 0; i < h; i++) {
            int bit = 1 << i, price = cost[i * w + j];
            int right = j + 1 < w && cost[i * w + j + 1] >= 0;
            int down = i + 1 < h && cost[(i + 1) * w + j] >= 0;
            for (int m = 0; m < full; m++) nxt[m] = big;
            for (int mask = 0; mask < full; mask++) {
                int v = best[mask];
                if (v == big) continue;
                if (mask & bit) {
                    if (v < nxt[mask ^ bit]) nxt[mask ^ bit] = v;
                    continue;
                }
                if (price < 0) {
                    if (v < nxt[mask]) nxt[mask] = v;
                    continue;
                }
                if (v + price < nxt[mask]) nxt[mask] = v + price;
                if (right && v < nxt[mask | bit]) nxt[mask | bit] = v;
                if (down && !(mask & (bit << 1)) && v < nxt[mask | (bit << 1)]) nxt[mask | (bit << 1)] = v;
            }
            int* t = best; best = nxt; nxt = t;
        }
    }
    return best[0];
}

int main(void) {
    int h, w;
    static int cost[1000];
    if (scanf("%d %d", &h, &w) != 2) return 0;
    for (int i = 0; i < h * w; i++) scanf("%d", &cost[i]);
    printf("%d\n", cheapest_cover(h, w, cost));
    return 0;
}

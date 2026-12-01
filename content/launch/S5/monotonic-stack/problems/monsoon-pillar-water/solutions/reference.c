#include <stdio.h>

#define MAXN 100000

static int h[MAXN], st[MAXN];

/* Total units of water on top of the pillars. The stack holds possible left walls (heights
   never go up from bottom to top); a taller pillar i fills one flat layer above each popped
   floor, between the new top and i. */
long long trapped_water(const int *h, int n) {
    long long water = 0; /* up to about 10^11 */
    int top = -1;
    for (int i = 0; i < n; i++) {
        while (top >= 0 && h[st[top]] < h[i]) {
            int bottom = st[top--];
            if (top < 0) break; /* no left wall: the water runs off */
            int left = st[top];
            long long width = i - left - 1;
            long long depth = (h[left] < h[i] ? h[left] : h[i]) - h[bottom];
            water += width * depth;
        }
        st[++top] = i;
    }
    return water;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &h[i]);
        printf("%lld\n", trapped_water(h, n));
    }
    return 0;
}

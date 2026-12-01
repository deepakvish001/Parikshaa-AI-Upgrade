#include <stdio.h>
#include <stdlib.h>

/* A small min-heap of long long values. */
static long long *h;
static int hs;

static void push(long long v) {
    int i = hs++;
    h[i] = v;
    while (i > 0 && h[(i - 1) / 2] > h[i]) {
        long long tmp = h[i];
        h[i] = h[(i - 1) / 2];
        h[(i - 1) / 2] = tmp;
        i = (i - 1) / 2;
    }
}

static long long pop(void) {
    long long top = h[0];
    h[0] = h[--hs];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < hs && h[l] < h[b]) b = l;
        if (r < hs && h[r] < h[b]) b = r;
        if (b == i) break;
        long long tmp = h[i];
        h[i] = h[b];
        h[b] = tmp;
        i = b;
    }
    return top;
}

/* Walk past the stalls in order and stop at every one. If the money drops below 0,
   undo the worst stop taken so far: the most negative amount (the top of the min-heap). */
int most_stops(long long money, long long *gains, int n) {
    h = malloc(sizeof(long long) * (n + 1));
    hs = 0;
    int stops = 0;
    for (int i = 0; i < n; i++) {
        long long g = gains[i];
        money += g;
        stops += 1;
        if (g < 0) push(g);
        if (money < 0) {
            money -= pop();
            stops -= 1;
        }
    }
    free(h);
    return stops;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long m;
        scanf("%d %lld", &n, &m);
        long long *gains = malloc(sizeof(long long) * n);
        for (int i = 0; i < n; i++) scanf("%lld", &gains[i]);
        printf("%d\n", most_stops(m, gains, n));
        free(gains);
    }
    return 0;
}

#include <stdio.h>
#include <stdlib.h>

/* A small max-heap of long long values. */
static long long *h;
static int hs;

static void push(long long v) {
    int i = hs++;
    h[i] = v;
    while (i > 0 && h[(i - 1) / 2] < h[i]) {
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
        if (l < hs && h[l] > h[b]) b = l;
        if (r < hs && h[r] > h[b]) b = r;
        if (b == i) break;
        long long tmp = h[i];
        h[i] = h[b];
        h[b] = tmp;
        i = b;
    }
    return top;
}

/* Each coupon halves one bill (rounding down), and coupons may stack on the same bill.
   Greedy: the next coupon always goes on the biggest bill right now, because it saves the most. */
long long least_total(long long *prices, int n, int k) {
    h = malloc(sizeof(long long) * (n + 1));
    hs = 0;
    for (int i = 0; i < n; i++) push(prices[i]);
    for (int used = 0; used < k; used++) {
        if (h[0] == 0) break;
        long long big = pop();
        push(big / 2);
    }
    long long total = 0;
    for (int i = 0; i < hs; i++) total += h[i];
    free(h);
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        long long *prices = malloc(sizeof(long long) * n);
        for (int i = 0; i < n; i++) scanf("%lld", &prices[i]);
        printf("%lld\n", least_total(prices, n, k));
        free(prices);
    }
    return 0;
}

#include <stdio.h>
#include <stdlib.h>

static long long *C;

static int by_need(const void *x, const void *y) {
    long long a = C[*(const int *)x], b = C[*(const int *)y];
    return (a > b) - (a < b);
}

/* A max-heap of profits in one array. */
static long long *h;
static int hn = 0;

static void heap_push(long long x) {
    int i = hn++;
    h[i] = x;
    while (i > 0 && h[i] > h[(i - 1) / 2]) {
        long long t = h[i]; h[i] = h[(i - 1) / 2]; h[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static long long heap_pop(void) {
    long long top = h[0];
    h[0] = h[--hn];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, best = i;
        if (l < hn && h[l] > h[best]) best = l;
        if (r < hn && h[r] > h[best]) best = r;
        if (best == i) break;
        long long t = h[i]; h[i] = h[best]; h[best] = t;
        i = best;
    }
    return top;
}

long long best_money(long long *c, const long long *p, int n, int k, long long w) {
    C = c;
    int *order = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) order[i] = i;
    qsort(order, n, sizeof(int), by_need);
    h = malloc(sizeof(long long) * n);
    hn = 0;
    int ptr = 0;
    for (int r = 0; r < k; r++) {
        while (ptr < n && c[order[ptr]] <= w) heap_push(p[order[ptr++]]); /* unlock */
        if (hn == 0) break; /* nothing can be started, now or later */
        w += heap_pop();
    }
    free(order);
    free(h);
    return w;
}

int main(void) {
    int n, k;
    long long w;
    if (scanf("%d %d %lld", &n, &k, &w) != 3) return 0;
    long long *c = malloc(sizeof(long long) * n), *p = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    printf("%lld\n", best_money(c, p, n, k, w));
    return 0;
}

#include <stdio.h>
#include <stdlib.h>

/* Exchange argument: order i should come before order j when t[i] * w[j] < t[j] * w[i], that is,
   when t[i] / w[i] is smaller. Compare with cross products, never with divisions. */
static const long long *gt, *gw;

static int by_ratio(const void *a, const void *b) {
    int i = *(const int *)a, j = *(const int *)b;
    long long x = gt[i] * gw[j], y = gt[j] * gw[i];
    return (x > y) - (x < y);
}

long long least_fine(const long long *t, const long long *w, int n) {
    int *order = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) order[i] = i;
    gt = t;
    gw = w;
    qsort(order, n, sizeof(int), by_ratio);
    long long clock = 0, total = 0;
    for (int k = 0; k < n; k++) {
        int i = order[k];
        clock += t[i];
        total += w[i] * clock;
    }
    free(order);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *t = malloc(sizeof(long long) * n), *w = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", least_fine(t, w, n));
    free(t);
    free(w);
    return 0;
}

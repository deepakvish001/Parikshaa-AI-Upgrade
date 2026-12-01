#include <stdio.h>
#include <stdlib.h>

static long long *h, *w;

/* Best banner that covers both shop mid and shop mid + 1, inside lo..hi. */
static long long cross_best(int lo, int mid, int hi) {
    int i = mid, j = mid + 1;
    long long low = h[i] < h[j] ? h[i] : h[j];
    long long width = w[i] + w[j];
    long long best = low * width;
    while (i > lo || j < hi) {
        /* Grow towards the taller next shop: the height drops as little as possible. */
        if (j < hi && (i == lo || h[j + 1] >= h[i - 1])) {
            j++;
            if (h[j] < low) low = h[j];
            width += w[j];
        } else {
            i--;
            if (h[i] < low) low = h[i];
            width += w[i];
        }
        if (low * width > best) best = low * width;
    }
    return best;
}

long long best_area(int lo, int hi) {
    if (lo == hi) return h[lo] * w[lo];
    int mid = (lo + hi) / 2;
    long long left_best = best_area(lo, mid);
    long long right_best = best_area(mid + 1, hi);
    long long cross = cross_best(lo, mid, hi);
    long long res = left_best > right_best ? left_best : right_best;
    return cross > res ? cross : res;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    w = malloc(sizeof(long long) * n);
    h = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    printf("%lld\n", best_area(0, n - 1));
    return 0;
}

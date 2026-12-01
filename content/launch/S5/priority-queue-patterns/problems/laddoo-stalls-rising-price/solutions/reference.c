#include <stdio.h>
#include <stdlib.h>

/* A min-heap of (current price, stall) in two arrays. */
static long long *hp;
static int *hs;
static int hn = 0;

static int smaller(int x, int y) {
    if (hp[x] != hp[y]) return hp[x] < hp[y];
    return hs[x] < hs[y];
}

static void swap_at(int x, int y) {
    long long tp = hp[x]; hp[x] = hp[y]; hp[y] = tp;
    int ts = hs[x]; hs[x] = hs[y]; hs[y] = ts;
}

static void sift_down(int i) {
    for (;;) {
        int l = 2 * i + 1, r = l + 1, best = i;
        if (l < hn && smaller(l, best)) best = l;
        if (r < hn && smaller(r, best)) best = r;
        if (best == i) return;
        swap_at(i, best);
        i = best;
    }
}

long long min_cost(const long long *a, const long long *d, int n, int k) {
    hp = malloc(sizeof(long long) * n);
    hs = malloc(sizeof(int) * n);
    hn = n;
    for (int i = 0; i < n; i++) { hp[i] = a[i]; hs[i] = i; }
    for (int i = n / 2 - 1; i >= 0; i--) sift_down(i);
    long long total = 0;
    for (int step = 0; step < k; step++) {
        /* The top is the cheapest laddoo. Buy it, raise that stall's price, and sift it down. */
        total += hp[0];
        hp[0] += d[hs[0]];
        sift_down(0);
    }
    free(hp);
    free(hs);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * n), *d = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    printf("%lld\n", min_cost(a, d, n, k));
    free(a);
    free(d);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>

/* A min-heap of lump weights in one array. */
static long long *h;
static int hn = 0;

static void sift_up(int i) {
    while (i > 0 && h[i] < h[(i - 1) / 2]) {
        long long t = h[i]; h[i] = h[(i - 1) / 2]; h[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static void sift_down(int i) {
    for (;;) {
        int l = 2 * i + 1, r = l + 1, best = i;
        if (l < hn && h[l] < h[best]) best = l;
        if (r < hn && h[r] < h[best]) best = r;
        if (best == i) return;
        long long t = h[i]; h[i] = h[best]; h[best] = t;
        i = best;
    }
}

static long long heap_pop(void) {
    long long top = h[0];
    h[0] = h[--hn];
    sift_down(0);
    return top;
}

static void heap_push(long long x) {
    h[hn] = x;
    sift_up(hn++);
}

long long min_press_cost(const long long *w, int n, int k) {
    h = malloc(sizeof(long long) * (n + k));
    hn = 0;
    for (int i = 0; i < n; i++) h[hn++] = w[i];
    /* Pad with empty lumps until (count - 1) is a multiple of k - 1. */
    int r = (n - 1) % (k - 1);
    if (r != 0) for (int p = 0; p < k - 1 - r; p++) h[hn++] = 0;
    for (int i = hn / 2 - 1; i >= 0; i--) sift_down(i);
    long long total = 0;
    while (hn > 1) {
        long long press = 0;
        for (int t = 0; t < k; t++) press += heap_pop();
        total += press;
        heap_push(press);
    }
    free(h);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *w = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", min_press_cost(w, n, k));
    free(w);
    return 0;
}

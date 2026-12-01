#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long lo, hi;
} Runner;

static int byLo(const void *a, const void *b) {
    long long x = ((const Runner *)a)->lo, y = ((const Runner *)b)->lo;
    return (x > y) - (x < y);
}

static int byValue(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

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

/* Pairs from the smallest size up. A runner opens once the size reaches lo; among the open
   runners, the pair goes to the one whose range ends first (the top of a min-heap of hi). */
int most_runners(Runner *w, int n, long long *sizes, int m) {
    qsort(w, n, sizeof(Runner), byLo);
    qsort(sizes, m, sizeof(long long), byValue);
    h = malloc(sizeof(long long) * (n + 1));
    hs = 0;
    int p = 0, matched = 0;
    for (int j = 0; j < m; j++) {
        long long s = sizes[j];
        while (p < n && w[p].lo <= s) push(w[p++].hi);
        while (hs > 0 && h[0] < s) pop();
        if (hs > 0) {
            pop();
            matched++;
        }
    }
    free(h);
    return matched;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m;
        scanf("%d %d", &n, &m);
        Runner *w = malloc(sizeof(Runner) * n);
        long long *sizes = malloc(sizeof(long long) * m);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &w[i].lo, &w[i].hi);
        for (int j = 0; j < m; j++) scanf("%lld", &sizes[j]);
        printf("%d\n", most_runners(w, n, sizes, m));
        free(w);
        free(sizes);
    }
    return 0;
}

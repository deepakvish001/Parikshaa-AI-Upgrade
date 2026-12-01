#include <stdio.h>
#include <stdlib.h>

/* A min-heap of (price, shop) pairs, written by hand; the index inside each shop is kept in pos[]. */
static long long *hv;
static int *hs;
static int hsize;

static int h_less(int a, int b) {
    if (hv[a] != hv[b]) return hv[a] < hv[b];
    return hs[a] < hs[b];
}

static void h_swap(int a, int b) {
    long long t1 = hv[a]; hv[a] = hv[b]; hv[b] = t1;
    int t2 = hs[a]; hs[a] = hs[b]; hs[b] = t2;
}

static void h_push(long long v, int s) {
    int i = hsize++;
    hv[i] = v;
    hs[i] = s;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (!h_less(i, p)) break;
        h_swap(i, p);
        i = p;
    }
}

static void h_pop(void) {
    hsize--;
    hv[0] = hv[hsize];
    hs[0] = hs[hsize];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < hsize && h_less(l, b)) b = l;
        if (r < hsize && h_less(r, b)) b = r;
        if (b == i) break;
        h_swap(i, b);
        i = b;
    }
}

/* Shop j has len[j] prices starting at price + start[j]. k-way merge with one head per shop. */
void narrowest_band(const long long *price, const int *start, const int *len, int k, long long *lo, long long *hi, int *count) {
    int *pos = calloc(k, sizeof(int));
    long long cur_max = 0, best = -1, last = -1;
    hsize = 0;
    for (int j = 0; j < k; j++) {
        h_push(price[start[j]], j);
        if (price[start[j]] > cur_max) cur_max = price[start[j]];
    }
    *count = 0;
    for (;;) {
        long long v = hv[0];
        int j = hs[0];
        h_pop();
        long long width = cur_max - v;
        if (best == -1 || width < best) {
            best = width;
            *lo = v;
            *hi = cur_max;
            *count = 1;
            last = v;
        } else if (width == best && v != last) {
            (*count)++;
            last = v;
        }
        if (pos[j] + 1 == len[j]) break;
        pos[j]++;
        long long nxt = price[start[j] + pos[j]];
        h_push(nxt, j);
        if (nxt > cur_max) cur_max = nxt;
    }
    free(pos);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long *price = malloc(sizeof(long long) * 100005);
    int *start = malloc(sizeof(int) * 100005);
    int *len = malloc(sizeof(int) * 100005);
    hv = malloc(sizeof(long long) * 100005);
    hs = malloc(sizeof(int) * 100005);
    while (t--) {
        int k, used = 0;
        scanf("%d", &k);
        for (int j = 0; j < k; j++) {
            scanf("%d", &len[j]);
            start[j] = used;
            for (int i = 0; i < len[j]; i++) scanf("%lld", &price[used++]);
        }
        long long lo, hi;
        int count;
        narrowest_band(price, start, len, k, &lo, &hi, &count);
        printf("%lld %lld %d\n", lo, hi, count);
    }
    return 0;
}

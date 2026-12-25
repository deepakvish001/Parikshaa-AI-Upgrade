#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* every code in s..e-1 can pair with every code in l..r-1 */
typedef struct {
    int s, e, l, r;
} Block;

static int by_value(const void* p, const void* q) {
    int u = *(const int*)p, v = *(const int*)q;
    return (u > v) - (u < v);
}

long long brightest_pairs(int n, int k, int* a) {
    qsort(a, n, sizeof(int), by_value);
    static int ones[30][30001];
    for (int j = 0; j < 30; j++)
        for (int i = 0; i < n; i++) ones[j][i + 1] = ones[j][i] + ((a[i] >> j) & 1);
    static Block one[30001], two[30001], three[30001];
    Block *blocks = one, *diff = two, *same = three;
    int size = 1;
    blocks[0] = (Block){0, n, 0, n};
    long long need = 2LL * k, total = 0;
    int fixed = 0;
    for (int b = 29; b >= 0; b--) {
        const int* bits = ones[b];
        int nd = 0, ns = 0;
        for (int t = 0; t < size; t++) {
            Block p = blocks[t];
            int m = p.e - (bits[p.e] - bits[p.s]);
            int w = p.r - (bits[p.r] - bits[p.l]);
            if (p.s < m) {
                if (w < p.r) diff[nd++] = (Block){p.s, m, w, p.r};
                if (p.l < w) same[ns++] = (Block){p.s, m, p.l, w};
            }
            if (m < p.e) {
                if (p.l < w) diff[nd++] = (Block){m, p.e, p.l, w};
                if (w < p.r) same[ns++] = (Block){m, p.e, w, p.r};
            }
        }
        long long count = 0;
        for (int t = 0; t < nd; t++) count += (long long)(diff[t].e - diff[t].s) * (diff[t].r - diff[t].l);
        Block* spare = blocks;
        if (count >= need) {
            fixed |= 1 << b;
            blocks = diff;
            diff = spare;
            size = nd;
        } else {
            need -= count;
            total += count * (fixed | (1 << b));
            for (int j = 0; j < b; j++) {
                const int* q = ones[j];
                long long c = 0;
                for (int t = 0; t < nd; t++) {
                    Block p = diff[t];
                    long long x = q[p.e] - q[p.s];
                    long long y = q[p.r] - q[p.l];
                    c += x * (p.r - p.l - y) + (p.e - p.s - x) * y;
                }
                total += c << j;
            }
            blocks = same;
            same = spare;
            size = ns;
        }
    }
    total += need * fixed;
    return total / 2;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", brightest_pairs(n, k, a));
    free(a);
    return 0;
}

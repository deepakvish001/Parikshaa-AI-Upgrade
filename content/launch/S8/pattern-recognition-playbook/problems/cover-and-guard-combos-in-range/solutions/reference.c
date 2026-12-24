#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

long long count_combos(int lo, int hi, int n, const int* cm, const int* cp, int m, const int* gm, const int* gp) {
    long long* covers = malloc(n * sizeof *covers);
    long long* all = malloc(m * sizeof *all);
    static int start[1002];
    for (int i = 0; i < n; i++) covers[i] = cm[i] * 100000LL + cp[i];
    for (int i = 0; i < m; i++) {
        all[i] = gm[i] * 100000LL + gp[i];
        start[gm[i] + 1]++;
    }
    qsort(covers, n, sizeof *covers, cmp);
    qsort(all, m, sizeof *all, cmp);
    for (int k = 1; k <= 1001; k++) start[k] += start[k - 1];
    long long total = 0;
    int upper = 0, lower = 0, last = 0;
    for (int i = 0; i < n; i++) {
        int model = (int)(covers[i] / 100000);
        long long x = covers[i] % 100000;
        if (model != last) {
            upper = lower = start[model + 1];
            last = model;
        }
        while (upper > start[model] && x + all[upper - 1] % 100000 > hi) upper--;
        while (lower > start[model] && x + all[lower - 1] % 100000 >= lo) lower--;
        total += upper - lower;
    }
    free(covers);
    free(all);
    return total;
}

int main(void) {
    static int a[48000], b[48000], c[48000], d[48000];
    int n, m, lo, hi;
    if (scanf("%d %d %d %d", &n, &m, &lo, &hi) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    for (int i = 0; i < m; i++) scanf("%d", &c[i]);
    for (int i = 0; i < m; i++) scanf("%d", &d[i]);
    printf("%lld\n", count_combos(lo, hi, n, a, b, m, c, d));
    return 0;
}

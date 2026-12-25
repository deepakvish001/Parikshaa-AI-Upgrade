#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queries[k] is {l, r, j, s}, cooks numbered from 1. Writes a[k] and b[k]; a[k] = -1 for an impossible taste. */
void who_cooked(int n, const int* w, const int* p, int q, int queries[][4], long long* a, long long* b) {
    long long* salty = (long long*)calloc(n + 1, sizeof(long long));
    long long* fine = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        salty[i + 1] = salty[i] + (long long)w[i] * p[i];
        fine[i + 1] = fine[i] + (long long)w[i] * (100 - p[i]);
    }
    for (int k = 0; k < q; k++) {
        int l = queries[k][0], r = queries[k][1], j = queries[k][2];
        const long long* pre = queries[k][3] == 1 ? salty : fine;
        long long total = pre[r] - pre[l - 1];
        if (total == 0) {
            a[k] = -1;
            b[k] = 0;
            continue;
        }
        long long own = pre[j] - pre[j - 1];
        long long g = own, h = total;
        while (h != 0) {
            long long rest = g % h;
            g = h;
            h = rest;
        }
        a[k] = own / g;
        b[k] = total / g;
    }
    free(salty);
    free(fine);
}

int main(void) {
    static int w[50005], p[50005], queries[20005][4];
    static long long a[20005], b[20005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    for (int k = 0; k < q; k++)
        for (int i = 0; i < 4; i++) scanf("%d", &queries[k][i]);
    who_cooked(n, w, p, q, queries, a, b);
    for (int k = 0; k < q; k++) {
        if (a[k] < 0) printf("-1\n");
        else printf("%lld %lld\n", a[k], b[k]);
    }
    return 0;
}

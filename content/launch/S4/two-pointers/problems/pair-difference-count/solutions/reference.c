#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    qsort(h, (size_t)n, sizeof(long long), cmp);
    /* runs of equal heights: vals[t] is a height, cnts[t] how many students have it */
    long long *vals = malloc(sizeof(long long) * (size_t)n), *cnts = malloc(sizeof(long long) * (size_t)n);
    int m = 0;
    for (int i = 0; i < n; i++) {
        if (m > 0 && vals[m - 1] == h[i]) cnts[m - 1]++;
        else { vals[m] = h[i]; cnts[m] = 1; m++; }
    }
    long long ans = 0;
    if (k == 0) {
        for (int t = 0; t < m; t++) ans += cnts[t] * (cnts[t] - 1) / 2;
    } else {
        int j = 0;
        for (int i = 0; i < m; i++) {
            long long want = vals[i] + k;
            while (j < m && vals[j] < want) j++;
            if (j < m && vals[j] == want) ans += cnts[i] * cnts[j];
        }
    }
    printf("%lld\n", ans);
    free(h); free(vals); free(cnts);
    return 0;
}

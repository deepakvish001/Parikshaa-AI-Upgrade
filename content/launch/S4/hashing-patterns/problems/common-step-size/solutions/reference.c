#include <stdio.h>
#include <stdlib.h>

/* C has no built-in map, so we sort the changes: equal changes end up side by side. */
static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *b = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    int m = n - 1;
    long long *d = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < m; i++) d[i] = b[i + 1] - b[i];
    qsort(d, (size_t)m, sizeof(long long), cmp);
    long long best = 0;
    int bestCnt = 0;
    int i = 0;
    while (i < m) {
        int j = i;
        while (j < m && d[j] == d[i]) j++;
        /* runs come in increasing order, so a strictly larger count is needed: ties keep the smaller change */
        if (j - i > bestCnt) { bestCnt = j - i; best = d[i]; }
        i = j;
    }
    printf("%lld %d\n", best, bestCnt);
    free(b);
    free(d);
    return 0;
}

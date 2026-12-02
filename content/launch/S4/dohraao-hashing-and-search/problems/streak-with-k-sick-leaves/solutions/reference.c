#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *d = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    qsort(d, (size_t)n, sizeof(long long), cmp_ll);
    long long m = 0;   /* keep each present day once */
    for (int i = 0; i < n; i++)
        if (m == 0 || d[i] != d[m - 1]) d[m++] = d[i];
    long long best = 0, l = 0;
    for (long long r = 0; r < m; r++) {
        while ((d[r] - d[l]) - (r - l) > k) l++;
        if (r - l + 1 > best) best = r - l + 1;
    }
    printf("%lld\n", best + k);
    free(d);
    return 0;
}

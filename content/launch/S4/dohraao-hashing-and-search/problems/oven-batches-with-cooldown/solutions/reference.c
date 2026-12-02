#include <stdio.h>
#include <stdlib.h>

/* No hash map in C: sort the types, then equal types stand in runs and each run's length is a frequency. */
static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    long long c;
    if (scanf("%d %lld", &n, &c) != 2) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    qsort(t, (size_t)n, sizeof(long long), cmp_ll);
    long long top = 0, ties = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && t[j] == t[i]) j++;
        long long f = j - i;
        if (f > top) { top = f; ties = 1; }
        else if (f == top) ties++;
        i = j;
    }
    long long frame = (top - 1) * (c + 1) + ties;
    long long ans = frame > n ? frame : n;
    printf("%lld\n", ans);
    free(t);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <assert.h>

static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b); /* not a - b: that can overflow */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &t[i]) != 1) return 0;
    qsort(t, (size_t)n, sizeof(long long), cmp);
    long long best = 0, a = 0, b = 0; // every gap is at least 1
    for (int i = 1; i < n; i++) {
        assert(t[i] != t[i - 1]);
        long long g = t[i] - t[i - 1];
        if (g > best) { best = g; a = t[i - 1]; b = t[i]; }
    }
    printf("%lld %lld %lld\n", best, a, b);
    free(t);
    return 0;
}

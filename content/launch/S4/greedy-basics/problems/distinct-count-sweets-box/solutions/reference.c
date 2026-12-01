#include <stdio.h>
#include <stdlib.h>

static int desc(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x < y) - (x > y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *c = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    qsort(c, (size_t)n, sizeof(long long), desc);   /* the biggest count first */
    long long allowed = c[0], removed = 0;
    for (int i = 0; i < n; i++) {
        long long keep = c[i] < allowed ? c[i] : allowed;
        removed += c[i] - keep;
        allowed = keep > 0 ? keep - 1 : 0;
    }
    printf("%lld\n", removed);
    free(c);
    return 0;
}

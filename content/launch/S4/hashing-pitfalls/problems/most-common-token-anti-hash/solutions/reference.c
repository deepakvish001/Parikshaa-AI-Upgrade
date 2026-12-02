#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so sort and count runs: equal tags end up next to each other. */
static int cmp_ll(const void *p, const void *q) {
    long long x = *(const long long *)p, y = *(const long long *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp_ll);
    long long best = 0;
    int best_c = 0;
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        /* runs come in increasing order, so a strict > keeps the smallest tag on a tie */
        if (j - i > best_c) {
            best_c = j - i;
            best = a[i];
        }
        i = j;
    }
    printf("%lld %d\n", best, best_c);
    free(a);
    return 0;
}

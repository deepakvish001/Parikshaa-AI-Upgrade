#include <stdio.h>
#include <stdlib.h>

/* C has no built-in hash set, so this version sorts the numbers and walks 2 pointers inward. */
static int cmp(const void *p, const void *q) {
    long long x = *(const long long *)p, y = *(const long long *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp);
    long long jodis = 0;
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        long long s = a[lo] + a[hi];   /* up to 2 * 10^9 in size: 64-bit */
        if (s < t) {
            lo++;
        } else if (s > t) {
            hi--;
        } else {
            jodis++;   /* the pair {a[lo], a[hi]} uses 2 different cards */
            long long u = a[lo], v = a[hi];
            while (lo < hi && a[lo] == u) lo++;   /* skip every copy of u */
            while (hi >= lo && a[hi] == v) hi--;  /* and every copy of v */
        }
    }
    printf("%lld\n", jodis);
    free(a);
    return 0;
}

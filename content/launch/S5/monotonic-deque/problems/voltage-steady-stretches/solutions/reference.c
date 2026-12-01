#include <stdio.h>
#include <stdlib.h>

/* Count the stretches l..r with max - min <= d. For each r the good left ends are left..r, so we
   add r - left + 1. Two int[] deques of indices: hi (values falling) and lo (values rising). */
long long count_steady(const int *v, int n, int d) {
    int *hi = malloc(sizeof(int) * n), *lo = malloc(sizeof(int) * n);
    int hh = 0, ht = 0, lh = 0, lt = 0; /* heads and tails */
    int left = 0;
    long long total = 0; /* up to n(n+1)/2, about 5 * 10^9: needs 64 bits */
    for (int r = 0; r < n; r++) {
        while (ht > hh && v[hi[ht - 1]] <= v[r]) ht--;
        hi[ht++] = r;
        while (lt > lh && v[lo[lt - 1]] >= v[r]) lt--;
        lo[lt++] = r;
        while (v[hi[hh]] - v[lo[lh]] > d) {
            left++; /* the stretch left..r is too shaky: drop the oldest reading */
            if (hi[hh] < left) hh++;
            if (lo[lh] < left) lh++;
        }
        total += r - left + 1;
    }
    free(hi);
    free(lo);
    return total;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int *v = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", count_steady(v, n, d));
    free(v);
    return 0;
}

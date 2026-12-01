#include <stdio.h>
#include <stdlib.h>

/* C has no hash set: sort a copy of b and look each a[i] up with binary search, O(n log n).
   The positions are compared on the original arrays, before anything is sorted. */
static int cmp(const void *x, const void *y) {
    int p = *(const int *)x, q = *(const int *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n), *b = malloc(sizeof(int) * n), *s = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &b[i]) != 1) return 0;
        s[i] = b[i];
    }
    qsort(s, n, sizeof(int), cmp);
    long long same = 0, found = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] == b[i]) same++;
        if (bsearch(&a[i], s, n, sizeof(int), cmp)) found++;
    }
    printf("%lld %lld\n", same, found);
    free(a);
    free(b);
    free(s);
    return 0;
}

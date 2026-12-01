#include <stdio.h>
#include <stdlib.h>

static long long a[200000];

static int cmp(const void* p, const void* q) {
    long long u = *(const long long*)p, v = *(const long long*)q;
    return (u > v) - (u < v);
}

int main(void) {
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, n, sizeof(long long), cmp);
    /* l is the cheapest snack still in play, r the costliest. */
    int l = 0, r = n - 1;
    long long count = 0; /* up to about 2 * 10^10 pairs: 64-bit */
    while (l < r) {
        if (a[l] + a[r] <= x) {
            count += r - l; /* a[l] fits with every price from l + 1 to r */
            l++;
        } else {
            r--; /* a[r] fits with nobody left */
        }
    }
    printf("%lld\n", count);
    return 0;
}

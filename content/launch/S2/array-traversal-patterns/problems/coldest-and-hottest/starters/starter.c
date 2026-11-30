#include <stdio.h>

static long long a[100000];

/* Write the smallest reading of a into *lo and the largest into *hi.
   Find both in one walk. */
void coldest_and_hottest(const long long *a, int n, long long *lo, long long *hi) {
    *lo = 0;
    *hi = 0;
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long lo, hi;
    coldest_and_hottest(a, n, &lo, &hi);
    printf("%lld %lld\n", lo, hi);
    return 0;
}

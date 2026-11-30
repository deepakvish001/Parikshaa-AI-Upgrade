#include <stdio.h>

static long long a[100000];

/* One walk, two answers, written through the pointers lo and hi.
   Both start at box 0, a real reading. */
void coldest_and_hottest(const long long *a, int n, long long *lo, long long *hi) {
    *lo = a[0];
    *hi = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < *lo) *lo = a[i];
        if (a[i] > *hi) *hi = a[i];
    }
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

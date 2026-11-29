#include <stdio.h>

static long long a[2000];

/* Add x to positions l..r of a (1-based, both ends included). Change a itself. */
void add_range(long long *a, int l, int r, long long x) {
    /* TODO: your code here */
}

/* Write the smallest value of a into *lo and the biggest into *hi. */
void min_and_max(const long long *a, int n, long long *lo, long long *hi) {
    /* TODO: your code here */
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    while (q--) {
        int l, r;
        long long x;
        scanf("%d %d %lld", &l, &r, &x);
        add_range(a, l, r, x);
    }
    long long lo = 0, hi = 0;
    min_and_max(a, n, &lo, &hi);
    for (int i = 0; i < n; i++) printf(i ? " %lld" : "%lld", a[i]);
    printf("\n%lld %lld\n", lo, hi);
    return 0;
}

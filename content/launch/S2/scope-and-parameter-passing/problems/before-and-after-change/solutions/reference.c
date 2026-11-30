#include <stdio.h>

static long long a[2000];

/* Changes the caller's array: positions l..r (1-based, both included) get x. */
void add_range(long long *a, int l, int r, long long x) {
    for (int i = l - 1; i <= r - 1; i++) a[i] += x;
}

/* Two answers through pointers. Start both from a[0]. */
void min_and_max(const long long *a, int n, long long *lo, long long *hi) {
    *lo = a[0];
    *hi = a[0];
    for (int i = 0; i < n; i++) {
        if (a[i] < *lo) *lo = a[i];
        if (a[i] > *hi) *hi = a[i];
    }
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

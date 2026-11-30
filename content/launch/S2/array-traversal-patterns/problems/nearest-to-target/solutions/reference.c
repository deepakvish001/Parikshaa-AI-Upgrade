#include <stdio.h>

static long long a[100000];

/* Start from box 0. A value wins if its gap to t is smaller, or the gap is equal and the value is smaller.
   A gap can reach 4000000000, so it is a long long. */
long long nearest_to_target(const long long *a, int n, long long t) {
    long long best = a[0];
    long long best_gap = a[0] - t;
    if (best_gap < 0) best_gap = -best_gap;
    for (int i = 1; i < n; i++) {
        long long gap = a[i] - t;
        if (gap < 0) gap = -gap;
        if (gap < best_gap || (gap == best_gap && a[i] < best)) {
            best = a[i];
            best_gap = gap;
        }
    }
    return best;
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", nearest_to_target(a, n, t));
    return 0;
}

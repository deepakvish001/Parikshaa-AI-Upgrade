#include <stdio.h>
#include <stdlib.h>

/* Splits needed so that no box has more than x pieces, stopping as soon as the total passes k. */
static long long splits_needed_up_to(const long long *a, int n, long long x, long long k) {
    long long need = 0;
    for (int i = 0; i < n; i++) {
        need += (a[i] - 1) / x;
        if (need > k) return need;
    }
    return need;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long biggest = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        if (a[i] > biggest) biggest = a[i];
    }
    /* "first true": the smallest x with splits_needed_up_to(x) <= k */
    long long lo = 1, hi = biggest, ans = biggest;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (splits_needed_up_to(a, n, mid, k) <= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    free(a);
    return 0;
}

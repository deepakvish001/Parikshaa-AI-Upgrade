#include <stdio.h>
#include <stdlib.h>

/* Bags needed to lift every section below x up to x, stopping as soon as the total passes B. */
static long long bags_needed_up_to(const long long *h, int n, long long x, long long B) {
    long long need = 0;
    for (int i = 0; i < n; i++) {
        if (h[i] < x) {
            need += x - h[i];
            if (need > B) return need;
        }
    }
    return need;
}

int main(void) {
    int n;
    long long B;
    if (scanf("%d %lld", &n, &B) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);
    long long low = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &h[i]);
        if (i == 0 || h[i] < low) low = h[i];
    }
    /* "last true": the largest x with bags_needed_up_to(x) <= B */
    long long lo = low, hi = low + B, ans = low;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (bags_needed_up_to(h, n, mid, B) <= B) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    printf("%lld\n", ans);
    free(h);
    return 0;
}

#include <stdio.h>

static long long a[50000];

/* Hours to peel every crate at speed s: a crate of x mangoes takes ceil(x / s) hours.
   The total can reach 5 * 10^13 at s = 1, so it is a long long, and we stop once it passes h. */
static long long hours_at(int n, long long s, long long h) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += (a[i] + s - 1) / s;
        if (total > h) return total;
    }
    return total;
}

int main(void) {
    int n;
    long long h;
    if (scanf("%d %lld", &n, &h) != 2) return 0;
    long long top = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        if (a[i] > top) top = a[i];
    }
    /* Decision: can every crate be peeled in h hours at speed s? If s works, s + 1 works too.
       lo = 1 is the slowest speed; hi = max(a) always works (1 hour per crate, and n <= h). */
    long long lo = 1, hi = top, ans = top;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (hours_at(n, mid, h) <= h) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    return 0;
}

#include <math.h>
#include <stdio.h>

/* floor(sqrt(x)) for 0 <= x <= 10^18: a double guess, corrected with exact integer squares. */
static long long isqrt_exact(long long x) {
    long long s = (long long)sqrt((double)x);
    while (s > 0 && s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    return s;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long l, r;
        scanf("%lld %lld", &l, &r);
        printf("%lld\n", isqrt_exact(r) - isqrt_exact(l - 1));
    }
    return 0;
}

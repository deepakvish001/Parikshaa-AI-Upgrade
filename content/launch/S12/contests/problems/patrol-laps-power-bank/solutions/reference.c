#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long cut(long long x, long long c) {
    return x < 0 ? 0 : (x > c ? c : x);
}
/* Returns the charge after k laps. */
long long charge_after_laps(int n, long long c, long long e, long long k, const long long* a) {
    long long low = 0, high = c, first = e, total = 0;
    for (int i = 0; i < n; i++) {
        low = cut(low + a[i], c);
        high = cut(high + a[i], c);
        first = cut(first + a[i], c);
        total += a[i];
    }
    if (total != 0 && k - 1 > c / llabs(total)) return total > 0 ? high : low;
    long long r = first + (k - 1) * total;
    if (r < low) r = low;
    if (r > high) r = high;
    return r;
}

int main(void) {
    int n;
    long long c, e, k;
    if (scanf("%d %lld %lld %lld", &n, &c, &e, &k) != 4) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", charge_after_laps(n, c, e, k, a));
    free(a);
    return 0;
}

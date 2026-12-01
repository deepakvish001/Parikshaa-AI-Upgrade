#include <stdio.h>

static long long a[200000];

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]); /* already sorted */
    long long bd = 4000000000LL, bs = 0, bx = 0, by = 0;
    int l = 0, r = n - 1;
    while (l < r) {
        long long s = a[l] + a[r];
        long long d = s >= t ? s - t : t - s;
        /* Smaller difference wins; on a tie the smaller sum, then the smaller first weight. */
        if (d < bd || (d == bd && (s < bs || (s == bs && a[l] < bx)))) {
            bd = d; bs = s; bx = a[l]; by = a[r];
        }
        if (s < t) l++;
        else r--;
    }
    printf("%lld %lld %lld\n", bd, bx, by);
    return 0;
}

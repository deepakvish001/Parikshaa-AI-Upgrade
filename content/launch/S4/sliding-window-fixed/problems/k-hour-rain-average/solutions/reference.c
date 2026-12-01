#include <stdio.h>

static long long r[200000];

int main(void) {
    int n, k;
    long long t;
    if (scanf("%d %d %lld", &n, &k, &t) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &r[i]);
    /* Average >= t is the same as total >= t * k, with no division. Up to 2 * 10^14, so long long. */
    long long need = t * k;
    long long total = 0;
    for (int i = 0; i < k; i++) total += r[i];
    int heavy = (total >= need) ? 1 : 0;
    /* Slide: reading i comes in, reading i - k leaves (0-based). The last window ends at i = n - 1. */
    for (int i = k; i < n; i++) {
        total += r[i] - r[i - k];
        if (total >= need) heavy++;
    }
    printf("%d\n", heavy);
    return 0;
}

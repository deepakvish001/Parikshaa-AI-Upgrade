#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long s = 0, x;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &x);
        s += x;
    }
    /* C "/" rounds towards 0; step down (floor) or up (ceil) when it rounded the wrong way. */
    long long lo = s / n, hi = s / n;
    if (s % n != 0 && s < 0) lo--;
    if (s % n != 0 && s > 0) hi++;
    printf("%lld %lld\n", lo, hi);
    return 0;
}

#include <stdio.h>

/* days = total - n * low, all in long long: the total reaches 8 * 10^13. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0, low = -1;
    for (int i = 0; i < n; i++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        total += x;
        if (low < 0 || x < low) low = x;
    }
    long long days = total - (long long)n * low;
    printf("%lld %lld\n", days, low + days);
    return 0;
}

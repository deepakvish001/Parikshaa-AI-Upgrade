#include <stdio.h>

static long long d[200000];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    /* The first window is days 1..k (0-based 0..k-1). A total can reach 2 * 10^14, so long long. */
    long long total = 0;
    for (int i = 0; i < k; i++) total += d[i];
    printf("%lld", total);
    /* Slide: day i comes in, day i - k leaves (0-based). The last window ends at i = n - 1. */
    for (int i = k; i < n; i++) {
        total += d[i] - d[i - k];
        printf(" %lld", total);
    }
    printf("\n");
    return 0;
}

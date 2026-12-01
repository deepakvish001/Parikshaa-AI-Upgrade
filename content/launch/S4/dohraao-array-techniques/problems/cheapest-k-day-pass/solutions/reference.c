#include <stdio.h>

static long long c[200000];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    /* The window of nights 1..k is the first one. A total can reach 2 * 10^14, so long long. */
    long long total = 0;
    for (int i = 0; i < k; i++) total += c[i];
    long long best = total;
    int start = 1;
    /* Slide right: index i comes in, index i - k goes out. */
    for (int i = k; i < n; i++) {
        total += c[i] - c[i - k];
        if (total < best) { /* strictly smaller: on a tie the earlier start stays */
            best = total;
            start = i - k + 2;
        }
    }
    printf("%lld %d\n", best, start);
    return 0;
}

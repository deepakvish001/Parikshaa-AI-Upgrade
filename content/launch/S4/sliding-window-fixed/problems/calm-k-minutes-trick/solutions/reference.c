#include <stdio.h>

static long long c[200000];
static int t[200000];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    /* Customers in alert minutes are happy whatever Bholu does. Up to 2 * 10^14, so long long. */
    long long base = 0;
    for (int i = 0; i < n; i++)
        if (t[i] == 0) base += c[i];
    /* win = rescued customers in the window of minutes i - k + 1 .. i (0-based). */
    long long win = 0;
    for (int i = 0; i < k; i++) win += c[i] * t[i];
    long long best = win;
    for (int i = k; i < n; i++) {
        /* Slide by 1: minute i comes in, minute i - k goes out. */
        win += c[i] * t[i] - c[i - k] * t[i - k];
        if (win > best) best = win;
    }
    printf("%lld\n", base + best);
    return 0;
}

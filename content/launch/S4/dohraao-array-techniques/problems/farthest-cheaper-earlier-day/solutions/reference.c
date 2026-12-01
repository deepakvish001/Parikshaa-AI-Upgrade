#include <stdio.h>

static long long a[200000], low[200000], high[200000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    /* low[i] = cheapest price on days 0..i; high[j] = dearest price on days j..n-1. */
    low[0] = a[0];
    for (int k = 1; k < n; k++) low[k] = low[k - 1] < a[k] ? low[k - 1] : a[k];
    high[n - 1] = a[n - 1];
    for (int k = n - 2; k >= 0; k--) high[k] = high[k + 1] > a[k] ? high[k + 1] : a[k];
    int best = 0, i = 0, j = 0;
    while (i < n && j < n) {
        if (low[i] <= high[j]) {
            if (j - i > best) best = j - i;
            j++;
        } else {
            i++;
        }
    }
    printf("%d\n", best);
    return 0;
}

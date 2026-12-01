#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    /* pre[i] = total of days 1..i; a stretch j+1..i has at least k days when j <= i - k */
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    long long low = pre[0], best = LLONG_MIN;
    for (int i = k; i <= n; i++) {
        if (pre[i - k] < low) low = pre[i - k];
        if (pre[i] - low > best) best = pre[i] - low;
    }
    printf("%lld\n", best);
    free(pre);
    return 0;
}

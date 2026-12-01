#include <stdio.h>

static long long pre[200001];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    /* Days are 1-based: pre[i] = p[1] + ... + p[i], pre[0] = 0. Up to 2 * 10^14, so long long. */
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    /* Days s .. s + k - 1 add up to pre[s + k - 1] - pre[s - 1]. */
    long long best = pre[k] - pre[0];
    int start = 1;
    for (int s = 2; s <= n - k + 1; s++) {
        long long total = pre[s + k - 1] - pre[s - 1];
        if (total > best) { /* strictly larger: on a tie the earlier start stays */
            best = total;
            start = s;
        }
    }
    printf("%lld %d\n", best, start);
    return 0;
}

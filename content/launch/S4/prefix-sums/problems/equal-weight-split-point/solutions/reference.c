#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* pre[i] = total of plots 1..i; pre[0] = 0. Totals reach 7 * 10^13, so long long. */
    long long *pre = calloc((size_t)n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    int answer = -1;
    for (int i = 1; i <= n; i++) {
        long long left = pre[i - 1];       /* plots 1..i-1 */
        long long right = pre[n] - pre[i]; /* plots i+1..n */
        if (left == right) {
            answer = i;
            break;
        }
    }
    printf("%d\n", answer);
    free(pre);
    return 0;
}

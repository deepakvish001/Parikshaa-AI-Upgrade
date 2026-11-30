#include <stdio.h>

static long long prices[20];
static int n;

long long count_window(int i, long long total, long long low, long long high) {
    /* Base case: every lot is decided; total is the cost of this one pick. */
    if (i == n) return (low <= total && total <= high) ? 1 : 0;
    /* total can reach 2 * 10^10, so it is long long. */
    long long skip = count_window(i + 1, total, low, high);
    long long take = count_window(i + 1, total + prices[i], low, high);
    return skip + take;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long low, high;
        scanf("%d %lld %lld", &n, &low, &high);
        for (int i = 0; i < n; i++) scanf("%lld", &prices[i]);
        long long ways = count_window(0, 0, low, high);
        /* The empty pick has total 0 and was counted when low == 0; it is not allowed. */
        if (low == 0) ways--;
        printf("%lld\n", ways);
    }
    return 0;
}

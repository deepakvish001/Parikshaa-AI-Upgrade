#include <stdio.h>

#define MAXN 100005
static long long a[MAXN], od[MAXN], use_cnt[MAXN + 2], add[MAXN + 2];
static int ol[MAXN], orr[MAXN];

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    for (int j = 1; j <= m; j++) scanf("%d %d %lld", &ol[j], &orr[j], &od[j]);
    /* Step 1: how many times is each order used? +1 at x, -1 at y + 1, then a running sum. */
    for (int b = 0; b < k; b++) {
        int x, y;
        scanf("%d %d", &x, &y);
        use_cnt[x] += 1;
        use_cnt[y + 1] -= 1;
    }
    /* Step 2: order j adds d[j] * times to stalls l..r. */
    long long times = 0;
    for (int j = 1; j <= m; j++) {
        times += use_cnt[j];
        add[ol[j]] += od[j] * times;
        add[orr[j] + 1] -= od[j] * times;
    }
    /* Step 3: a running sum of add gives the total increase of each stall. */
    long long run = 0;
    for (int i = 1; i <= n; i++) {
        run += add[i];
        printf("%lld%c", a[i] + run, i == n ? '\n' : ' ');
    }
    return 0;
}

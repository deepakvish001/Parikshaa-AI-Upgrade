#include <stdio.h>

#define MAXN 100000
#define MOD 1000000007LL

static long long a[MAXN];
static int st[MAXN + 1];

/* Sum of (max - min) over all stretches, modulo 10^9 + 7. Each element adds
   a[t] * (t - p) * (i - t) to the sum of maximums (or minimums). Ties: p stops at a strictly
   bigger (smaller) value, i at an equal or bigger (smaller) one. */
long long total_swing(const long long *a, int n) {
    long long sum_max = 0, sum_min = 0;
    int top = -1;
    for (int i = 0; i <= n; i++) {
        while (top >= 0 && (i == n || a[st[top]] <= a[i])) {
            int t = st[top--];
            int p = top >= 0 ? st[top] : -1;
            long long count = (long long)(t - p) * (i - t) % MOD;
            sum_max = (sum_max + a[t] % MOD * count) % MOD;
        }
        st[++top] = i;
    }
    top = -1;
    for (int i = 0; i <= n; i++) {
        while (top >= 0 && (i == n || a[st[top]] >= a[i])) {
            int t = st[top--];
            int p = top >= 0 ? st[top] : -1;
            long long count = (long long)(t - p) * (i - t) % MOD;
            sum_min = (sum_min + a[t] % MOD * count) % MOD;
        }
        st[++top] = i;
    }
    return ((sum_max - sum_min) % MOD + MOD) % MOD; /* the difference can be negative */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", total_swing(a, n));
    return 0;
}

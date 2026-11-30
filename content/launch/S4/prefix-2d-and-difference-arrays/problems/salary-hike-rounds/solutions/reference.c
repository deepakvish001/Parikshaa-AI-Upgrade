#include <stdio.h>
#include <limits.h>

static long long a[100001];
/* d[i] is how much the total raise changes from worker i - 1 to worker i. n + 2 boxes. */
static long long d[100002];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    for (int j = 0; j < q; j++) {
        int l, r;
        long long x;
        scanf("%d %d %lld", &l, &r, &x);
        d[l] += x;
        d[r + 1] -= x;
    }
    /* run is the total raise of worker i; the final pay is a[i] + run, up to about 10^14. */
    long long best = LLONG_MIN, run = 0;
    int who = 0;
    for (int i = 1; i <= n; i++) {
        run += d[i];
        long long pay = a[i] + run;
        if (pay > best) { /* strictly larger: on a tie the smaller index stays */
            best = pay;
            who = i;
        }
    }
    printf("%lld %d\n", best, who);
    return 0;
}

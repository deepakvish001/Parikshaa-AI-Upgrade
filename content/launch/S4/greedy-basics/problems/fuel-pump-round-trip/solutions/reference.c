#include <stdio.h>

static long long g[200001], c[200001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &g[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &c[i]);
    /* tank and total can reach 2 * 10^14 in size, so long long. */
    int start = 1;
    long long tank = 0, total = 0;
    for (int i = 1; i <= n; i++) {
        long long d = g[i] - c[i];
        total += d;
        tank += d;
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    printf("%d\n", total >= 0 ? start : -1);
    return 0;
}

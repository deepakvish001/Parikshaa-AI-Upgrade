#include <stdio.h>

static long long h[30001];
static long long pre[30001];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &h[i]);
    /* Gap i lies between step i and step i + 1. pre[i] = effort of gaps 1..i, pre[0] = 0. */
    pre[0] = 0;
    for (int i = 1; i < n; i++) {
        long long gap = h[i + 1] - h[i];
        if (gap < 0) gap = -gap;
        pre[i] = pre[i - 1] + gap;
    }
    for (int j = 0; j < q; j++) {
        int l, r;
        scanf("%d %d", &l, &r);
        if (l > r) { int t = l; l = r; r = t; }
        /* From step l to step r we cross gaps l, l + 1, ..., r - 1. */
        printf("%lld\n", pre[r - 1] - pre[l - 1]);
    }
    return 0;
}

#include <stdio.h>

/* The template: read the parents, then answer the m orders one by one. */
static int par[100001];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &par[i]);
    while (m--) {
        int t, v = 0;
        scanf("%d", &t);
        if (t != 2) scanf("%d", &v);
        long long res = 0; /* TODO: answer order t (1: close v, 2: open records, 3: open children of v) */
        printf("%lld\n", res);
    }
    return 0;
}

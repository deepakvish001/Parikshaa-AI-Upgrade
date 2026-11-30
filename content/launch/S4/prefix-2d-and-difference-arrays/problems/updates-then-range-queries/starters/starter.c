#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));   /* a[1..n] */
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    while (m--) {
        int l, r;
        long long x;
        scanf("%d %d %lld", &l, &r, &x);
        /* TODO: record the update "add x to shelves l..r" */
    }
    /* TODO: build what you need for the questions */
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        long long ans = 0;   /* TODO: the total stock of shelves l..r */
        printf("%lld\n", ans);
    }
    free(a);
    return 0;
}

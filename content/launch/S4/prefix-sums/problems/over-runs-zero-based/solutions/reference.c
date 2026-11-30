#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* pre[k] = runs of the first k overs, that is overs 0..k-1; pre[0] = 0. */
    long long *pre = calloc((size_t)n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        pre[i + 1] = pre[i] + x;
    }
    for (int k = 0; k < q; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        printf("%lld\n", pre[r + 1] - pre[l]);
    }
    free(pre);
    return 0;
}

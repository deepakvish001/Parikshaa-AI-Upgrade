#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));
    long long *d = calloc((size_t)(n + 2), sizeof(long long));   /* d[n + 1] catches r = n */
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    while (m--) {
        int l, r;
        long long x;
        scanf("%d %d %lld", &l, &r, &x);
        d[l] += x;
        d[r + 1] -= x;
    }
    /* add = packets added to shelf i; pre[i] = final stock of shelves 1..i, all 64-bit */
    long long add = 0;
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        add += d[i];
        pre[i] = pre[i - 1] + a[i] + add;
    }
    char *out = malloc((size_t)q * 24 + 1);
    size_t len = 0;
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        len += (size_t)sprintf(out + len, "%lld\n", pre[r] - pre[l - 1]);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(pre);
    free(d);
    free(a);
    return 0;
}

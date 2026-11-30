#include <stdio.h>
#include <stdlib.h>

/* 1-based arrays with n + 1 slots: a[1..n], pre[0] = 0, pre[i] = a[1] + ... + a[i] (long long). */
int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = calloc((size_t)n + 1, sizeof(long long));
    long long *pre = calloc((size_t)n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        if (scanf("%lld", &a[i]) != 1) return 0;
        pre[i] = pre[i - 1] + a[i];
    }
    char *out = malloc((size_t)q * 17 + 16);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int kind;
        if (scanf("%d", &kind) != 1) return 0;
        if (kind == 1) {
            int p;
            if (scanf("%d", &p) != 1) return 0;
            len += sprintf(out + len, "%lld\n", a[p]);
        } else {
            int l, r;
            if (scanf("%d %d", &l, &r) != 2) return 0;
            len += sprintf(out + len, "%lld\n", pre[r] - pre[l - 1]);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(pre);
    free(a);
    return 0;
}

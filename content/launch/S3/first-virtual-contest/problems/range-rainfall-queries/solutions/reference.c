#include <stdio.h>
#include <stdlib.h>

/* Two prefix arrays: rain (long long, up to 10^14) and wet days. */
static long long pre[100005];
static int wet[100005];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        pre[i] = pre[i - 1] + x;
        wet[i] = wet[i - 1] + (x > 0 ? 1 : 0);
    }
    char *out = malloc((size_t)q * 40 + 1);
    size_t pos = 0;
    for (int j = 0; j < q; j++) {
        int l, r;
        if (scanf("%d %d", &l, &r) != 2) return 0;
        long long total = pre[r] - pre[l - 1];
        int days = wet[r] - wet[l - 1];
        long long avg = days > 0 ? total / days : 0;
        pos += sprintf(out + pos, "%lld %lld\n", total, avg);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}

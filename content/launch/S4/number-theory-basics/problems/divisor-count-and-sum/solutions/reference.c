#include <stdio.h>
#include <stdlib.h>

static int cnt[200001];
static int sig[200001];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int *xs = malloc(sizeof(int) * q);
    int m = 1;
    for (int i = 0; i < q; i++) {
        scanf("%d", &xs[i]);
        if (xs[i] > m) m = xs[i];
    }
    /* cnt[k] = how many divisors k has, sig[k] = their sum (at most 833280 here). */
    for (int d = 1; d <= m; d++) {
        for (int k = d; k <= m; k += d) {
            cnt[k]++;
            sig[k] += d;
        }
    }
    char *buf = malloc((size_t)q * 24 + 16);
    size_t len = 0;
    for (int i = 0; i < q; i++) len += sprintf(buf + len, "%d %d\n", cnt[xs[i]], sig[xs[i]]);
    fwrite(buf, 1, len, stdout);
    free(buf);
    free(xs);
    return 0;
}

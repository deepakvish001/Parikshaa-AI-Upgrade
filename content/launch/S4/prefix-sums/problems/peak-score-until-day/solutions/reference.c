#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* best[i] = max(T[1], ..., T[i]) with T[i] = a[1] + ... + a[i]; T[0] = 0 never enters the max. */
    long long *best = malloc(sizeof(long long) * (size_t)(n + 1));
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        total += x;
        best[i] = (i == 1 || total > best[i - 1]) ? total : best[i - 1];
    }
    char *out = malloc((size_t)q * 22 + 1);
    size_t len = 0;
    while (q--) {
        int r;
        scanf("%d", &r);
        len += (size_t)sprintf(out + len, "%lld\n", best[r]);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(best);
    return 0;
}

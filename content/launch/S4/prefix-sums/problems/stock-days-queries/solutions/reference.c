#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* stock = c[1] + ... + c[i]; p2[i] = stock[1] + ... + stock[i], both 64-bit */
    long long *p2 = malloc(sizeof(long long) * (size_t)(n + 1));
    long long stock = 0;
    p2[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long ci;
        scanf("%lld", &ci);
        stock += ci;
        p2[i] = p2[i - 1] + stock;
    }
    char *out = malloc((size_t)q * 24 + 1);
    size_t len = 0;
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        len += (size_t)sprintf(out + len, "%lld\n", p2[r] - p2[l - 1]);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(p2);
    return 0;
}

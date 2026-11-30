#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* px[i] = XOR of the first i codes. px[0] = 0, because x ^ 0 = x. */
    int *px = calloc((size_t)n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int x;
        scanf("%d", &x);
        px[i] = px[i - 1] ^ x;
    }
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        len += (size_t)sprintf(out + len, "%d\n", px[r] ^ px[l - 1]);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(px);
    return 0;
}

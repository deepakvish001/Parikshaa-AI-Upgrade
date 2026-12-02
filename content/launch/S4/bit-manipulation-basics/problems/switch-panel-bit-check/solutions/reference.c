#include <stdio.h>
#include <stdlib.h>

int main(void) {
    long long x; /* up to 2^63 - 1, so it needs 64 bits */
    int q;
    if (scanf("%lld %d", &x, &q) != 2) return 0;
    char *out = malloc((size_t)q * 4 + 1);
    size_t len = 0;
    for (int t = 0; t < q; t++) {
        int i;
        scanf("%d", &i);
        /* Shift x itself right by i; bit i lands in place 0. */
        if ((x >> i) & 1) {
            out[len++] = 'O'; out[len++] = 'N'; out[len++] = '\n';
        } else {
            out[len++] = 'O'; out[len++] = 'F'; out[len++] = 'F'; out[len++] = '\n';
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}

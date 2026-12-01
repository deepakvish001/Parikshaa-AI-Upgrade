#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int s[20];
    for (int j = 0; j < n; j++) scanf("%d", &s[j]);
    int N = 1 << n;
    int *xr = calloc((size_t)N, sizeof(int));
    unsigned char *pc = calloc((size_t)N, 1);
    signed char *best = malloc((size_t)1 << m);
    for (int x = 0; x < (1 << m); x++) best[x] = -1;
    best[0] = 0; /* pressing nothing gives the all-off pattern */
    for (int mask = 1; mask < N; mask++) {
        int low = mask & -mask;
        int prev = mask ^ low;
        xr[mask] = xr[prev] ^ s[__builtin_ctz(low)];
        pc[mask] = (unsigned char)(pc[prev] + 1);
        int x = xr[mask];
        if (best[x] < 0 || pc[mask] < best[x]) best[x] = (signed char)pc[mask];
    }
    char *out = malloc((size_t)q * 4 + 1);
    size_t len = 0;
    while (q--) {
        int t;
        scanf("%d", &t);
        len += (size_t)sprintf(out + len, "%d\n", best[t]);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(best);
    free(pc);
    free(xr);
    return 0;
}

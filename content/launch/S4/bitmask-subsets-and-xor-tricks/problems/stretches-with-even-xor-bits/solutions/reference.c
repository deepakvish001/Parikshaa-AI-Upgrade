#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* cz[i] = how many of the prefix parities p[0..i - 1] are 0; p[0] = 0 is the empty prefix */
    long long *cz = malloc(sizeof(long long) * (size_t)(n + 2));
    cz[0] = 0;
    cz[1] = 1;
    int p = 0;
    for (int i = 0; i < n; i++) {
        unsigned x;
        scanf("%u", &x);
        p ^= __builtin_popcount(x) & 1;
        cz[i + 2] = cz[i + 1] + (1 - p);
    }
    char *out = malloc((size_t)q * 48 + 1);
    size_t len = 0;
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        long long m = r - l + 2;
        long long z = cz[r + 2] - cz[l];
        long long o = m - z;
        len += (size_t)sprintf(out + len, "%lld %lld\n", z * (z - 1) / 2 + o * (o - 1) / 2, z * o);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(cz);
    return 0;
}

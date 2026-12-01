#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int total = n * m;
    /* the rack stored shelf after shelf: shelf r, slot c is g[r * m + c] */
    long long *g = malloc(sizeof(long long) * (size_t)total);
    for (int i = 0; i < total; i++) scanf("%lld", &g[i]);
    char *out = malloc((size_t)q * 14 + 1);
    size_t len = 0;
    while (q--) {
        long long x;
        scanf("%lld", &x);
        int lo = 0, hi = total;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (g[(mid / m) * m + mid % m] >= x) hi = mid;
            else lo = mid + 1;
        }
        if (lo < total && g[lo] == x) len += (size_t)sprintf(out + len, "%d %d\n", lo / m + 1, lo % m + 1);
        else len += (size_t)sprintf(out + len, "-1\n");
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(g);
    return 0;
}

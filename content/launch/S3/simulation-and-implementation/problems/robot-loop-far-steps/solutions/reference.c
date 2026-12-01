#include <stdio.h>
#include <stdlib.h>

/* Prefix cells px[i], py[i] after the first i letters, the shift (dx, dy) of 1 full pass.
   After k steps: k / m passes and k % m letters. Dock: t = j * m + i, try every i. */
static long long loops_to(long long ox, long long oy, long long dx, long long dy) {
    if (dx == 0 && dy == 0) return (ox == 0 && oy == 0) ? 0 : -1;
    if (dx != 0) {
        if (ox % dx != 0) return -1;
        long long j = ox / dx;
        return (j >= 0 && oy == j * dy) ? j : -1;
    }
    if (ox != 0 || oy % dy != 0) return -1;
    long long j = oy / dy;
    return j >= 0 ? j : -1;
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    char *s = malloc((size_t)m + 2);
    if (scanf("%s", s) != 1) return 0;
    long long *px = calloc((size_t)m + 1, sizeof(long long));
    long long *py = calloc((size_t)m + 1, sizeof(long long));
    for (int i = 0; i < m; i++) {
        px[i + 1] = px[i] + (s[i] == 'R') - (s[i] == 'L');
        py[i + 1] = py[i] + (s[i] == 'U') - (s[i] == 'D');
    }
    long long dx = px[m], dy = py[m];
    char *out = malloc((size_t)q * 44 + 32);
    size_t len = 0;
    for (int idx = 0; idx < q; idx++) {
        long long k;
        if (scanf("%lld", &k) != 1) return 0;
        long long loops = k / m;
        int r = (int)(k % m);
        len += (size_t)sprintf(out + len, "%lld %lld\n", loops * dx + px[r], loops * dy + py[r]);
    }
    long long tx, ty;
    if (scanf("%lld %lld", &tx, &ty) != 2) return 0;
    long long best = -1;
    for (int i = 0; i < m; i++) {
        long long j = loops_to(tx - px[i], ty - py[i], dx, dy);
        if (j >= 0 && (best == -1 || j * m + i < best)) best = j * m + i;
    }
    len += (size_t)sprintf(out + len, "%lld\n", best);
    fwrite(out, 1, len, stdout);
    return 0;
}

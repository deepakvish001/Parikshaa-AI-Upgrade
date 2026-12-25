#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int limit(int x, int lo, int hi) {
    return x < lo ? lo : x > hi ? hi : x;
}

/* Box i is d[i], lo[i], hi[i]. Test j goes from box l[j] to box r[j] (1-based) with voltage v[j]; write out[j]. */
void final_voltage(int n, const int* d, const int* lo, const int* hi, int q, const int* l, const int* r, const int* v, int* out) {
    static int td[15][30000], tl[15][30000], th[15][30000];
    for (int i = 0; i < n; i++) {
        td[0][i] = d[i];
        tl[0][i] = lo[i];
        th[0][i] = hi[i];
    }
    for (int k = 1; (1 << k) <= n; k++)
        for (int i = 0; i + (1 << k) <= n; i++) {
            int s = i + (1 << (k - 1));
            td[k][i] = td[k - 1][i] + td[k - 1][s];
            tl[k][i] = limit(tl[k - 1][i] + td[k - 1][s], tl[k - 1][s], th[k - 1][s]);
            th[k][i] = limit(th[k - 1][i] + td[k - 1][s], tl[k - 1][s], th[k - 1][s]);
        }
    for (int j = 0; j < q; j++) {
        int at = l[j] - 1, left = r[j] - l[j] + 1, x = v[j];
        while (left > 0) {
            int k = 31 - __builtin_clz((unsigned)left);
            x = limit(x + td[k][at], tl[k][at], th[k][at]);
            at += 1 << k;
            left -= 1 << k;
        }
        out[j] = x;
    }
}

int main(void) {
    static int d[30000], lo[30000], hi[30000], l[30000], r[30000], v[30000], out[30000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &d[i], &lo[i], &hi[i]);
    for (int j = 0; j < q; j++) scanf("%d %d %d", &l[j], &r[j], &v[j]);
    final_voltage(n, d, lo, hi, q, l, r, v, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}

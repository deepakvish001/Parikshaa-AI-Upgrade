#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int x, int y) {
    while (y != 0) {
        int t = x % y;
        x = y;
        y = t;
    }
    return x;
}

/* Query j is l[j]..r[j], 1-based. Write its answer in out[j]. */
void largest_steps(int n, const int* a, int q, const int* l, const int* r, int* out) {
    static int table[16][30000];
    int m = n - 1;
    for (int i = 0; i < m; i++) table[0][i] = abs(a[i + 1] - a[i]);
    for (int k = 1; (1 << k) <= m; k++)
        for (int i = 0; i + (1 << k) <= m; i++) table[k][i] = common(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
    for (int j = 0; j < q; j++) {
        out[j] = 0;
        if (l[j] < r[j]) {
            int k = 31 - __builtin_clz((unsigned)(r[j] - l[j]));
            out[j] = common(table[k][l[j] - 1], table[k][r[j] - 1 - (1 << k)]);
        }
    }
}

int main(void) {
    static int a[30000], l[30000], r[30000], out[30000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    largest_steps(n, a, q, l, r, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}

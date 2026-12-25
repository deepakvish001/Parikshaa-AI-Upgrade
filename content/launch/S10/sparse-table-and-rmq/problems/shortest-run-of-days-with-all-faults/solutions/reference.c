#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Query j is l[j]..r[j], 1-based. Write its answer in out[j]. */
void shortest_run(int n, const int* a, int x, int q, const int* l, const int* r, int* out) {
    static int table[15][30000], end[30000];
    int last[30];
    for (int b = 0; b < 30; b++) last[b] = n;
    for (int i = n - 1; i >= 0; i--) {
        int latest = 0;
        for (int b = 0; b < 30; b++) {
            if (!(x >> b & 1)) continue;
            if (a[i] >> b & 1) last[b] = i;
            if (last[b] > latest) latest = last[b];
        }
        end[i] = latest;
        table[0][i] = latest < n ? latest - i + 1 : n + 1;
    }
    for (int k = 1; (1 << k) <= n; k++)
        for (int i = 0; i + (1 << k) <= n; i++) {
            int u = table[k - 1][i], v = table[k - 1][i + (1 << (k - 1))];
            table[k][i] = u < v ? u : v;
        }
    for (int j = 0; j < q; j++) {
        int start = l[j] - 1, low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            if (end[mid] <= r[j] - 1) low = mid + 1;
            else high = mid;
        }
        out[j] = -1;
        if (low > start) {
            int k = 31 - __builtin_clz((unsigned)(low - start));
            int u = table[k][start], v = table[k][low - (1 << k)];
            out[j] = u < v ? u : v;
        }
    }
}

int main(void) {
    static int a[30000], l[30000], r[30000], out[30000];
    int n, q, x;
    if (scanf("%d %d %d", &n, &q, &x) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    shortest_run(n, a, x, q, l, r, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}

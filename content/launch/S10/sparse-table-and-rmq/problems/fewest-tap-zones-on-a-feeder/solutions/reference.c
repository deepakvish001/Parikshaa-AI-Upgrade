#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Query j is l[j]..r[j], 1-based. Write its count in out[j]. */
void fewest_zones(int n, const int* a, int d, int q, const int* l, const int* r, int* out) {
    static int top[15][30000], bottom[15][30000], jump[15][30001];
    int levels = 32 - __builtin_clz((unsigned)n);
    for (int i = 0; i < n; i++) top[0][i] = bottom[0][i] = a[i];
    for (int k = 1; k < levels; k++)
        for (int i = 0; i + (1 << k) <= n; i++) {
            int s = i + (1 << (k - 1));
            top[k][i] = top[k - 1][i] > top[k - 1][s] ? top[k - 1][i] : top[k - 1][s];
            bottom[k][i] = bottom[k - 1][i] < bottom[k - 1][s] ? bottom[k - 1][i] : bottom[k - 1][s];
        }
    for (int i = 0; i < n; i++) {
        int at = i, high = a[i], low = a[i];
        for (int k = levels - 1; k >= 0; k--) {
            if (at + (1 << k) > n) continue;
            int x = top[k][at] > high ? top[k][at] : high;
            int y = bottom[k][at] < low ? bottom[k][at] : low;
            if (x - y <= d) {
                at += 1 << k;
                high = x;
                low = y;
            }
        }
        jump[0][i] = at;
    }
    jump[0][n] = n;
    for (int k = 1; k < levels; k++)
        for (int i = 0; i <= n; i++) jump[k][i] = jump[k - 1][jump[k - 1][i]];
    for (int j = 0; j < q; j++) {
        int at = l[j] - 1, ans = 1;
        for (int k = levels - 1; k >= 0; k--)
            if (jump[k][at] <= r[j] - 1) {
                at = jump[k][at];
                ans += 1 << k;
            }
        out[j] = ans;
    }
}

int main(void) {
    static int a[30000], l[30000], r[30000], out[30000];
    int n, q, d;
    if (scanf("%d %d %d", &n, &q, &d) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    fewest_zones(n, a, d, q, l, r, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}

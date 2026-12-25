#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Query j is l[j]..r[j], 1-based. Write its length in out[j]. */
void longest_climb(int n, const int* v, int q, const int* l, const int* r, int* out) {
    static int table[16][40000];
    static int last[40000];
    for (int i = 0; i < n; i++) table[0][i] = i > 0 && v[i] > v[i - 1] ? table[0][i - 1] + 1 : 1;
    last[n - 1] = n - 1;
    for (int i = n - 2; i >= 0; i--) last[i] = v[i + 1] > v[i] ? last[i + 1] : i;
    for (int k = 1; (1 << k) <= n; k++)
        for (int i = 0; i + (1 << k) <= n; i++) {
            int x = table[k - 1][i], y = table[k - 1][i + (1 << (k - 1))];
            table[k][i] = x > y ? x : y;
        }
    for (int j = 0; j < q; j++) {
        int a = l[j] - 1, b = r[j] - 1;
        int end = last[a] < b ? last[a] : b;
        int ans = end - a + 1;
        if (end < b) {
            int k = 31 - __builtin_clz((unsigned)(b - end));
            if (table[k][end + 1] > ans) ans = table[k][end + 1];
            if (table[k][b - (1 << k) + 1] > ans) ans = table[k][b - (1 << k) + 1];
        }
        out[j] = ans;
    }
}

int main(void) {
    static int v[40000], l[40000], r[40000], out[40000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    longest_climb(n, v, q, l, r, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}

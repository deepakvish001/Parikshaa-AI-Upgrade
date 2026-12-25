#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int x, int y) {
    while (y) { int t = x % y; x = y; y = t; }
    return x;
}
static int table[18][100005];

void same_remainder(int n, const int *a, int q, const int *l, const int *r, int *answers) {
    int m = n - 1;
    for (int i = 0; i < m; i++) table[0][i] = abs(a[i + 1] - a[i]);
    for (int k = 1, half = 1; 2 * half <= m; k++, half *= 2)
        for (int i = 0; i + 2 * half <= m; i++) table[k][i] = common(table[k - 1][i], table[k - 1][i + half]);
    for (int j = 0; j < q; j++) {
        int length = r[j] - l[j], g = 0;
        if (length > 0) {
            int k = 31 - __builtin_clz(length);
            g = common(table[k][l[j] - 1], table[k][r[j] - 1 - (1 << k)]);
        }
        answers[j] = g;
    }
}

int main(void) {
    static int a[100005], l[100005], r[100005], answers[100005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    for (int j = 0; j < q; j++) if (scanf("%d %d", &l[j], &r[j]) != 2) return 0;
    same_remainder(n, a, q, l, r, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    return 0;
}

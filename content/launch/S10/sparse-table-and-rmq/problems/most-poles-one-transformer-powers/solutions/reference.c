#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Query j is l[j]..r[j], 1-based. Write its number in out[j]. */
void most_poles(int n, const int* a, int q, const int* l, const int* r, int* out) {
    static int table[16][40000];
    for (int i = 0; i < n; i++) table[0][i] = a[i];
    for (int k = 1; (1 << k) <= n; k++)
        for (int i = 0; i + (1 << k) <= n; i++) {
            int x = table[k - 1][i], y = table[k - 1][i + (1 << (k - 1))];
            table[k][i] = x > y ? x : y;
        }
    for (int j = 0; j < q; j++) {
        int low = 0, high = r[j] - l[j] + 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            int end = r[j] - mid + 1;
            int k = 31 - __builtin_clz((unsigned)(end - l[j] + 1));
            if (table[k][l[j] - 1] >= mid || table[k][end - (1 << k)] >= mid) low = mid;
            else high = mid - 1;
        }
        out[j] = low;
    }
}

int main(void) {
    static int a[40000], l[40000], r[40000], out[40000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    most_poles(n, a, q, l, r, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}

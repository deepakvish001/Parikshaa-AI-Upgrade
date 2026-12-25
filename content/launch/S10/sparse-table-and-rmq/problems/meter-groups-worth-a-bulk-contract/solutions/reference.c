#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of groups whose gcd times length is at least t. */
long long count_groups(int n, const int* a, long long t) {
    long long g[64];
    int first[64], last[64], size = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        g[size] = a[r];
        first[size] = r;
        last[size] = r;
        size++;
        int kept = 0;
        for (int i = 0; i < size; i++) {
            long long h = g[i], y = a[r];
            while (y != 0) {
                long long rest = h % y;
                h = y;
                y = rest;
            }
            if (kept > 0 && g[kept - 1] == h) {
                last[kept - 1] = last[i];
            } else {
                g[kept] = h;
                first[kept] = first[i];
                last[kept] = last[i];
                kept++;
            }
        }
        size = kept;
        for (int i = 0; i < size; i++) {
            long long need = (t + g[i] - 1) / g[i];
            long long limit = r - need + 1;
            if (limit > last[i]) limit = last[i];
            if (limit >= first[i]) total += limit - first[i] + 1;
        }
    }
    return total;
}

int main(void) {
    static int a[70000];
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_groups(n, a, t));
    return 0;
}

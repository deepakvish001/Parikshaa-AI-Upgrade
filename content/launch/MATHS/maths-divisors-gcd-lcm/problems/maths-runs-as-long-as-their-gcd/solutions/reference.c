#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int x, int y) {
    while (y) { int t = x % y; x = y; y = t; }
    return x;
}

long long count_runs(int n, const int* a) {
    long long total = 0;
    int g[64], first[64], size = 0;
    for (int r = 0; r < n; r++) {
        int m = 0;
        for (int i = 0; i < size; i++) {
            int h = common(g[i], a[r]);
            if (m == 0 || g[m - 1] != h) {
                g[m] = h;
                first[m] = first[i];
                m++;
            }
        }
        if (m == 0 || g[m - 1] != a[r]) {
            g[m] = a[r];
            first[m] = r;
            m++;
        }
        size = m;
        for (int i = 0; i < size; i++) {
            int end = i + 1 < size ? first[i + 1] - 1 : r;
            long long start = (long long)r - g[i] + 1;
            if (first[i] <= start && start <= end) total++;
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_runs(n, a));
    free(a);
    return 0;
}

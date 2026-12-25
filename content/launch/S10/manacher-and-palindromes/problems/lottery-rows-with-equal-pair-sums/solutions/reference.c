#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of paired blocks with at least k tickets. */
long long pair_sum_rows(const long long* a, int n, int k) {
    int m = n - 1;
    int size = 2 * m + 1;
    long long* t = (long long*)malloc(size * sizeof(long long));
    int* d = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < size; i++) t[i] = (i % 2) ? a[i / 2 + 1] - a[i / 2] : -5000000000LL;
    int need = k - 1, center = 0, right = 0;
    long long total = 0;
    for (int c = 0; c < size; c++) {
        int r = 0;
        if (c < right) {
            r = d[2 * center - c];
            if (right - c < r) r = right - c;
        }
        while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
        d[c] = r;
        if (c + r > right) { center = c; right = c + r; }
        if (r >= need) total += (r - need) / 2 + 1;
    }
    free(t);
    free(d);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", pair_sum_rows(a, n, k));
    free(a);
    return 0;
}

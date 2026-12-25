#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long wedge(const long long* x, const long long* y, int i) { return llabs((x[i] - x[0]) * (y[i + 1] - y[0]) - (y[i] - y[0]) * (x[i + 1] - x[0])); }
/* Returns k and writes the difference of twice the areas. */
int fair_bund(int n, const long long* x, const long long* y, long long* diff) {
    long long total = 0;
    for (int i = 1; i + 1 < n; i++) total += wedge(x, y, i);
    long long part = 0, best = -1;
    int best_k = 0;
    for (int k = 3; k < n; k++) {
        part += wedge(x, y, k - 2);
        long long gap = llabs(total - part - part);
        if (best < 0 || gap < best) {
            best = gap;
            best_k = k;
        }
    }
    *diff = best;
    return best_k;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    long long diff;
    int k = fair_bund(n, x, y, &diff);
    printf("%d %lld\n", k, diff);
    free(x);
    free(y);
    return 0;
}

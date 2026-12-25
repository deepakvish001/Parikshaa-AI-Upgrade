#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}
static int hi(int x, int y) { return x > y ? x : y; }
static int lo(int x, int y) { return x < y ? x : y; }
/* Returns the smallest gap and writes the stamina of the resting rider. */
int rest_rider(int n, const int* a, int* resting) {
    int m = n / 2, top = 1000000000;
    int* b = (int*)malloc(n * sizeof(int));
    memcpy(b, a, n * sizeof(int));
    qsort(b, n, sizeof(int), by_value);
    int* w = (int*)malloc(6 * (m + 1) * sizeof(int));
    int *preHi = w, *preLo = w + (m + 1), *qHi = w + 2 * (m + 1), *qLo = w + 3 * (m + 1);
    int *rHi = w + 4 * (m + 1), *rLo = w + 5 * (m + 1);
    preHi[0] = 0;
    preLo[0] = top;
    qHi[m] = 0;
    rHi[m] = 0;
    qLo[m] = top;
    rLo[m] = top;
    for (int i = 0; i < m; i++) {
        int s = b[i] + b[2 * m - i];
        preHi[i + 1] = hi(preHi[i], s);
        preLo[i + 1] = lo(preLo[i], s);
    }
    for (int i = m - 1; i >= 0; i--) {
        int s = b[i + 1] + b[2 * m - i];
        qHi[i] = hi(qHi[i + 1], s);
        qLo[i] = lo(qLo[i + 1], s);
        int t = b[i] + b[2 * m - 1 - i];
        rHi[i] = hi(rHi[i + 1], t);
        rLo[i] = lo(rLo[i + 1], t);
    }
    int best = top, who = 0;
    for (int r = 0; r < n; r++) {
        int gap;
        if (r <= m) {
            gap = hi(preHi[r], qHi[r]) - lo(preLo[r], qLo[r]);
        } else {
            int k = 2 * m - r;
            gap = hi(preHi[k], rHi[k]) - lo(preLo[k], rLo[k]);
        }
        if (gap < best) {
            best = gap;
            who = b[r];
        }
    }
    free(b);
    free(w);
    *resting = who;
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int who;
    int gap = rest_rider(n, a, &who);
    printf("%d %d\n", gap, who);
    free(a);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Puts the k largest of r[0..n-1] into r[0..k-1]. */
static void top_k(double* r, int n, int k) {
    int lo = 0, hi = n - 1;
    unsigned seed = 12345;
    while (lo < hi) {
        seed = seed * 1103515245u + 12345u;
        double pivot = r[lo + (int)((seed >> 8) % (unsigned)(hi - lo + 1))];
        int i = lo, j = hi;
        while (i <= j) {
            while (r[i] > pivot) i++;
            while (r[j] < pivot) j--;
            if (i <= j) {
                double t = r[i];
                r[i] = r[j];
                r[j] = t;
                i++;
                j--;
            }
        }
        if (k - 1 <= j) hi = j;
        else if (k - 1 >= i) lo = i;
        else break;
    }
}

static double score(int n, int k, const int* x, const int* w, double p, double* r) {
    for (int i = 0; i < n; i++) r[i] = w[i] * (x[i] > p ? x[i] - p : p - x[i]);
    top_k(r, n, k);
    double sum = 0;
    for (int i = 0; i < k; i++) sum += r[i];
    return sum;
}
/* x[i] is the place and w[i] the urgency of village i. Returns the smallest score. */
double best_cost(int n, int k, const int* x, const int* w) {
    double lo = x[0], hi = x[0];
    for (int i = 0; i < n; i++) {
        if (x[i] < lo) lo = x[i];
        if (x[i] > hi) hi = x[i];
    }
    double* r = (double*)malloc(n * sizeof(double));
    for (int step = 0; step < 70; step++) {
        double third = (hi - lo) / 3;
        double left = lo + third, right = hi - third;
        if (score(n, k, x, w, left, r) < score(n, k, x, w, right, r)) hi = right;
        else lo = left;
    }
    double out = score(n, k, x, w, lo, r);
    free(r);
    return out;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &w[i]);
    printf("%.9f\n", best_cost(n, k, x, w));
    free(x);
    free(w);
    return 0;
}

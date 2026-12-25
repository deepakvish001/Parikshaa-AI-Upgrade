#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    double right, left;
} Span;

static int by_right(const void* a, const void* b) {
    double p = ((const Span*)a)->right, q = ((const Span*)b)->right;
    return (p > q) - (p < q);
}

/* Returns the smallest range. */
double min_range(const int* x, const int* y, int n, int k) {
    double low = 0;
    for (int i = 0; i < n; i++)
        if (y[i] > low) low = y[i];
    double high = low + 2000001.0;
    Span* spans = (Span*)malloc(n * sizeof(Span));
    for (int it = 0; it < 55; it++) {
        double mid = (low + high) / 2;
        for (int i = 0; i < n; i++) {
            double h = sqrt(mid * mid - (double)y[i] * y[i]);
            spans[i].right = x[i] + h;
            spans[i].left = x[i] - h;
        }
        qsort(spans, n, sizeof(Span), by_right);
        int used = 0;
        double last = -1e18;
        for (int i = 0; i < n; i++)
            if (spans[i].left > last) {
                used++;
                last = spans[i].right;
            }
        if (used <= k) high = mid;
        else low = mid;
    }
    free(spans);
    return high;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%.9f\n", min_range(x, y, n, k));
    free(x);
    free(y);
    return 0;
}

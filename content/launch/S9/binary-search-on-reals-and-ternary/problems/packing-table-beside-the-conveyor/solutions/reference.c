#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static double cost(double p, const int* x, const int* y, const int* w, int n) {
    double total = 0;
    for (int i = 0; i < n; i++) total += w[i] * sqrt((p - x[i]) * (p - x[i]) + (double)y[i] * y[i]);
    return total;
}

/* Returns the smallest total walking. */
double best_table_cost(const int* x, const int* y, const int* w, int n) {
    double low = 10001, high = -10001;
    for (int i = 0; i < n; i++) {
        if (x[i] < low) low = x[i];
        if (x[i] > high) high = x[i];
    }
    for (int it = 0; it < 90; it++) {
        double third = (high - low) / 3;
        double left = low + third, right = high - third;
        if (cost(left, x, y, w, n) < cost(right, x, y, w, n)) high = right;
        else low = left;
    }
    return cost(low, x, y, w, n);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &x[i], &y[i], &w[i]);
    printf("%.9f\n", best_table_cost(x, y, w, n));
    free(x);
    free(y);
    free(w);
    return 0;
}

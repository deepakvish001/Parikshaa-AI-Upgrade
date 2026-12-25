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
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}

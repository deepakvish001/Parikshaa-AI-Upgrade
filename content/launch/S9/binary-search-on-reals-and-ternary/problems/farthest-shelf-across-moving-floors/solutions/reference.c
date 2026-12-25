#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest sideways distance, or -1. */
double farthest(const int* h, const int* v, int n, int T) {
    int top = 0;
    double straight = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] > top) top = v[i];
        straight += (double)h[i] / v[i];
    }
    if (straight > T) return -1;
    double low = 0, high = 2e10;
    for (int it = 0; it < 100; it++) {
        double u = (low + high) / 2, spent = 0;
        for (int i = 0; i < n; i++) {
            double r = (double)v[i] / top;
            spent += (double)h[i] / v[i] * sqrt((1 + u * u) / (1 + (1 - r * r) * u * u));
        }
        if (spent <= T) low = u;
        else high = u;
    }
    double side = 0;
    for (int i = 0; i < n; i++) {
        double r = (double)v[i] / top;
        side += h[i] * r * low / sqrt(1 + (1 - r * r) * low * low);
    }
    return side;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &h[i], &v[i]);
    double answer = farthest(h, v, n, T);
    if (answer == -1) printf("-1\n");
    else printf("%.9f\n", answer);
    free(h);
    free(v);
    return 0;
}

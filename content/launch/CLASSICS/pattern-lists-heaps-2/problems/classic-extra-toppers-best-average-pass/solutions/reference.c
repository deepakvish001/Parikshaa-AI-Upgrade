#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static double gain(const int* p, const int* t, int i) {
    return (double)(t[i] - p[i]) / ((double)t[i] * (t[i] + 1));
}

static void sift_down(int* heap, const double* key, int n, int at) {
    while (2 * at + 1 < n) {
        int c = 2 * at + 1;
        if (c + 1 < n && key[heap[c + 1]] > key[heap[c]]) c++;
        if (key[heap[c]] <= key[heap[at]]) return;
        int swap = heap[at];
        heap[at] = heap[c];
        heap[c] = swap;
        at = c;
    }
}

/* p[i] of the t[i] students of class i pass. Returns the best average rate. */
double best_average(int n, int* p, int* t, int m) {
    int* heap = (int*)malloc(n * sizeof(int));
    double* key = (double*)malloc(n * sizeof(double));
    for (int i = 0; i < n; i++) {
        heap[i] = i;
        key[i] = gain(p, t, i);
    }
    for (int i = n / 2 - 1; i >= 0; i--) sift_down(heap, key, n, i);
    for (int k = 0; k < m; k++) {
        int i = heap[0];
        p[i]++;
        t[i]++;
        key[i] = gain(p, t, i);
        sift_down(heap, key, n, 0);
    }
    double sum = 0;
    for (int i = 0; i < n; i++) sum += (double)p[i] / t[i];
    free(heap);
    free(key);
    return sum / n;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &p[i], &t[i]);
    printf("%.6f\n", best_average(n, p, t, m));
    free(p);
    free(t);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* x, const void* y) {
    double a = *(const double*)x, b = *(const double*)y;
    return (a < b) - (a > b);
}

/* Stalls are indexed from 0 in order of arrival. Writes the n smallest totals into result. */
void row_costs(int n, const int* w, const int* a, const int* b, long long* result) {
    double* keys = (double*)malloc(n * sizeof(double));
    for (int i = 0; i < n; i++) keys[i] = (double)(a[i] - b[i]) / w[i];
    qsort(keys, n, sizeof(double), larger_first);
    int size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || keys[i] != keys[size - 1]) keys[size++] = keys[i];
    long long* wide = (long long*)calloc(size + 1, sizeof(long long));
    long long* left = (long long*)calloc(size + 1, sizeof(long long));
    long long* right = (long long*)calloc(size + 1, sizeof(long long));
    long long all_w = 0, all_a = 0, cost = 0;
    for (int i = 0; i < n; i++) {
        long long x = w[i], y = a[i], z = b[i];
        double key = (double)(a[i] - b[i]) / w[i];
        int low = 0, high = size - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (keys[mid] > key) low = mid + 1;
            else high = mid;
        }
        int at = low + 1;
        long long ahead_w = 0, ahead_a = 0, ahead_b = 0;
        for (int k = at; k > 0; k -= k & -k) {
            ahead_w += wide[k];
            ahead_a += left[k];
            ahead_b += right[k];
        }
        cost += y * ahead_w + x * ahead_b + z * (all_w - ahead_w) + x * (all_a - ahead_a);
        result[i] = cost;
        for (int k = at; k <= size; k += k & -k) {
            wide[k] += x;
            left[k] += y;
            right[k] += z;
        }
        all_w += x;
        all_a += y;
    }
    free(keys);
    free(wide);
    free(left);
    free(right);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &w[i], &a[i], &b[i]);
    long long* result = (long long*)malloc(n * sizeof(long long));
    row_costs(n, w, a, b, result);
    for (int i = 0; i < n; i++) printf("%lld\n", result[i]);
    free(w);
    free(a);
    free(b);
    free(result);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

int derby_plan(long long limit, long long a, long long b, int n, const int* kind, const int* slips, long long* best_penalty) {
    int* fish[2];
    long long* pre[2];
    int size[2] = {0, 0};
    for (int t = 0; t < 2; t++) {
        fish[t] = (int*)malloc(n * sizeof(int));
        pre[t] = (long long*)calloc(n + 1, sizeof(long long));
    }
    for (int i = 0; i < n; i++) {
        int t = kind[i] - 1;
        fish[t][size[t]++] = slips[i];
    }
    for (int t = 0; t < 2; t++) {
        qsort(fish[t], size[t], sizeof(int), by_value);
        for (int i = 0; i < size[t]; i++) pre[t][i + 1] = pre[t][i] + fish[t][i];
    }
    int total = 0;
    long long penalty = 0;
    for (long long i = 0; i <= size[0] && i * a <= limit; i++) {
        long long j = (limit - i * a) / b;
        if (j > size[1]) j = size[1];
        long long cost = a * i * (i + 1) / 2 + j * i * a + b * j * (j + 1) / 2 + 20 * (pre[0][i] + pre[1][j]);
        if (i + j > total || (i + j == total && cost < penalty)) {
            total = (int)(i + j);
            penalty = cost;
        }
    }
    *best_penalty = penalty;
    return total;
}

int main(void) {
    int n;
    long long limit, a, b, penalty = 0;
    if (scanf("%d %lld %lld %lld", &n, &limit, &a, &b) != 4) return 0;
    int* kind = (int*)malloc(n * sizeof(int));
    int* slips = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &kind[i], &slips[i]);
    int total = derby_plan(limit, a, b, n, kind, slips, &penalty);
    printf("%d %lld\n", total, penalty);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int down(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? 1 : a > b ? -1 : 0;
}

long long best_box(int n, int m, int k, const long long* bonus, const int* kind, const long long* value) {
    int* top = (int*)malloc(m * sizeof(int));
    long long* key = (long long*)malloc(n * sizeof(long long));
    for (int t = 0; t < m; t++) top[t] = -1;
    for (int i = 0; i < n; i++) {
        int t = kind[i] - 1;
        if (top[t] < 0 || value[i] > value[top[t]]) top[t] = i;
        key[i] = value[i];
    }
    for (int t = 0; t < m; t++)
        if (top[t] >= 0) key[top[t]] += bonus[t];
    qsort(key, n, sizeof(long long), down);
    long long score = 0;
    for (int i = 0; i < k; i++) score += key[i];
    free(top);
    free(key);
    return score;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    long long* bonus = (long long*)malloc(m * sizeof(long long));
    long long* value = (long long*)malloc(n * sizeof(long long));
    int* kind = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%lld", &bonus[i]);
    for (int i = 0; i < n; i++) scanf("%d %lld", &kind[i], &value[i]);
    printf("%lld\n", best_box(n, m, k, bonus, kind, value));
    return 0;
}

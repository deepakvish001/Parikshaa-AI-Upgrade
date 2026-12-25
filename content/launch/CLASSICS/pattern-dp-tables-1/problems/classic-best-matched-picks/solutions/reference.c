#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_total(int n, const int* a, int m, const int* b) {
    long long* above = (long long*)calloc(m, sizeof(long long));
    long long* row = (long long*)calloc(m, sizeof(long long));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            long long value = 1LL * a[i] * b[j];
            if (i && j && above[j - 1] > 0) value += above[j - 1];
            if (i && above[j] > value) value = above[j];
            if (j && row[j - 1] > value) value = row[j - 1];
            row[j] = value;
        }
        long long* swap = above;
        above = row;
        row = swap;
    }
    long long answer = above[m - 1];
    free(above);
    free(row);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < m; j++) scanf("%d", &b[j]);
    printf("%lld\n", best_total(n, a, m, b));
    free(a);
    free(b);
    return 0;
}

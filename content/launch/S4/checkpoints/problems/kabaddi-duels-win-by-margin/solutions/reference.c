#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

int most_wins(int n, int m, int d, int* h, int* v) {
    qsort(h, n, sizeof(int), by_value);
    qsort(v, m, sizeof(int), by_value);
    int wins = 0;
    for (int i = 0; i < n; i++) {
        if (wins < m && h[i] - v[wins] >= d) wins++;
    }
    return wins;
}

int main(void) {
    int n, m, d;
    if (scanf("%d %d %d", &n, &m, &d) != 3) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < m; i++) scanf("%d", &v[i]);
    printf("%d\n", most_wins(n, m, d, h, v));
    free(h);
    free(v);
    return 0;
}

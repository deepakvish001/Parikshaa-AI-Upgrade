#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int shared_stops(int n, const int* a, int m, const int* b) {
    int* where = (int*)calloc(1000001, sizeof(int));
    for (int j = 0; j < m; j++) where[b[j]] = j + 1;
    int* ends = (int*)malloc(n * sizeof(int));
    int length = 0;
    for (int i = 0; i < n; i++) {
        int p = where[a[i]];
        if (p == 0) continue;
        int low = 0, high = length;
        while (low < high) {
            int middle = (low + high) / 2;
            if (ends[middle] < p) low = middle + 1; else high = middle;
        }
        ends[low] = p;
        if (low == length) length++;
    }
    free(where);
    free(ends);
    return length;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < m; j++) scanf("%d", &b[j]);
    printf("%d\n", shared_stops(n, a, m, b));
    free(a);
    free(b);
    return 0;
}

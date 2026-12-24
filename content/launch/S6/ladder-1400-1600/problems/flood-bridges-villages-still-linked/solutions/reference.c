#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* parent[i], height[i] are for places 2..n. Writes one count for each level into counts. */
void linked_villages(int n, const int* parent, const int* height, int q, const int* levels, int* counts) {
    int* low = (int*)malloc((n + 1) * sizeof(int));
    low[1] = 2147483647;
    for (int i = 2; i <= n; i++) low[i] = low[parent[i]] < height[i] ? low[parent[i]] : height[i];
    int m = n - 1;
    int* values = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) values[i] = low[i + 2];
    qsort(values, m, sizeof(int), by_value);
    for (int j = 0; j < q; j++) {
        int left = 0, right = m;
        while (left < right) {
            int mid = (left + right) / 2;
            if (values[mid] <= levels[j]) left = mid + 1;
            else right = mid;
        }
        counts[j] = 1 + m - left;
    }
    free(low);
    free(values);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* height = (int*)calloc(n + 1, sizeof(int));
    int* levels = (int*)malloc(q * sizeof(int));
    int* counts = (int*)malloc(q * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d", &parent[i], &height[i]);
    for (int j = 0; j < q; j++) scanf("%d", &levels[j]);
    linked_villages(n, parent, height, q, levels, counts);
    for (int j = 0; j < q; j++) printf("%d ", counts[j]);
    printf("\n");
    free(parent);
    free(height);
    free(levels);
    free(counts);
    return 0;
}

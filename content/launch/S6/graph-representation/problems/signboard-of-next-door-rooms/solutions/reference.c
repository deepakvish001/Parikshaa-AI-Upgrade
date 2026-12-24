#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}
/* corridor i joins a[i] and b[i]. Room r (1..n) must get the sorted rooms
   list[start[r - 1]] .. list[start[r] - 1]. start has n + 1 places, list has 2 * m. */
void signboards(int n, int m, const int* a, const int* b, int* start, int* list) {
    int* fill = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) start[i] = 0;
    for (int i = 0; i < m; i++) {
        start[a[i]]++;
        start[b[i]]++;
    }
    for (int r = 1; r <= n; r++) start[r] += start[r - 1];
    for (int r = 0; r < n; r++) fill[r] = start[r];
    for (int i = 0; i < m; i++) {
        list[fill[a[i] - 1]++] = b[i];
        list[fill[b[i] - 1]++] = a[i];
    }
    for (int r = 0; r < n; r++) qsort(list + start[r], start[r + 1] - start[r], sizeof(int), by_value);
    free(fill);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int* start = (int*)calloc(n + 1, sizeof(int));
    int* list = (int*)malloc((2 * m + 1) * sizeof(int));
    signboards(n, m, a, b, start, list);
    for (int r = 0; r < n; r++) {
        printf("%d", start[r + 1] - start[r]);
        for (int i = start[r]; i < start[r + 1]; i++) printf(" %d", list[i]);
        printf("\n");
    }
    return 0;
}

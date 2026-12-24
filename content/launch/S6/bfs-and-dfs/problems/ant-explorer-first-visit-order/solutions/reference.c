#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_number(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Writes the diary into diary and returns its length. */
int visit_order(int n, int m, const int* u, const int* v, int* diary) {
    int* start = calloc(n + 2, sizeof(int));
    int* fill = calloc(n + 2, sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* seen = calloc(n + 1, sizeof(int));
    int* read = calloc(n + 1, sizeof(int));
    int* path = malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        start[u[i] + 1]++;
        start[v[i] + 1]++;
    }
    for (int c = 1; c <= n + 1; c++) start[c] += start[c - 1];
    for (int c = 0; c <= n + 1; c++) fill[c] = start[c];
    for (int i = 0; i < m; i++) {
        to[fill[u[i]]++] = v[i];
        to[fill[v[i]]++] = u[i];
    }
    for (int c = 1; c <= n; c++) qsort(to + start[c], start[c + 1] - start[c], sizeof(int), by_number);
    for (int c = 1; c <= n; c++) read[c] = start[c];
    int top = 0, size = 0;
    seen[1] = 1;
    path[top++] = 1;
    diary[size++] = 1;
    while (top > 0) {
        int x = path[top - 1];
        if (read[x] == start[x + 1]) {
            top--;
            continue;
        }
        int y = to[read[x]++];
        if (!seen[y]) {
            seen[y] = 1;
            diary[size++] = y;
            path[top++] = y;
        }
    }
    free(start); free(fill); free(to); free(seen); free(read); free(path);
    return size;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* diary = malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int size = visit_order(n, m, u, v, diary);
    for (int i = 0; i < size; i++) printf("%d%c", diary[i], i + 1 < size ? ' ' : '\n');
    free(u); free(v); free(diary);
    return 0;
}

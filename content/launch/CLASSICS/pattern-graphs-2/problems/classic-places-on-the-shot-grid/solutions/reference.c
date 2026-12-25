#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes all actors the rules allow into order[] and returns how many there are. */
static int order_of(int k, int m, const int* a, const int* b, int* order) {
    int* first = (int*)calloc(k + 1, sizeof(int));
    int* next = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(k + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        next[i + 1] = first[a[i]];
        first[a[i]] = i + 1;
        waiting[b[i]]++;
    }
    int size = 0, head = 0;
    for (int x = 1; x <= k; x++)
        if (waiting[x] == 0) order[size++] = x;
    while (head < size) {
        int u = order[head++];
        for (int e = first[u]; e; e = next[e])
            if (--waiting[b[e - 1]] == 0) order[size++] = b[e - 1];
    }
    free(first);
    free(next);
    free(waiting);
    return size;
}

/* grid has k*k zeros, row by row. Fill it and return 1, or return 0 if it is impossible.
   Above rule i is above_a[i], above_b[i]; left rule i is left_a[i], left_b[i]. */
int place_actors(int k, int r, const int* above_a, const int* above_b,
                 int c, const int* left_a, const int* left_b, int* grid) {
    int rows[405], cols[405], column[405];
    if (order_of(k, r, above_a, above_b, rows) < k) return 0;
    if (order_of(k, c, left_a, left_b, cols) < k) return 0;
    for (int j = 0; j < k; j++) column[cols[j]] = j;
    for (int i = 0; i < k; i++) grid[i * k + column[rows[i]]] = rows[i];
    return 1;
}

int main(void) {
    int k, r, c;
    if (scanf("%d %d %d", &k, &r, &c) != 3) return 0;
    int* aa = (int*)calloc(r + 1, sizeof(int));
    int* ab = (int*)calloc(r + 1, sizeof(int));
    int* la = (int*)calloc(c + 1, sizeof(int));
    int* lb = (int*)calloc(c + 1, sizeof(int));
    for (int i = 0; i < r; i++) if (scanf("%d %d", &aa[i], &ab[i]) != 2) return 0;
    for (int i = 0; i < c; i++) if (scanf("%d %d", &la[i], &lb[i]) != 2) return 0;
    int* grid = (int*)calloc((size_t)k * k, sizeof(int));
    if (!place_actors(k, r, aa, ab, c, la, lb, grid)) {
        printf("-1\n");
    } else {
        for (int i = 0; i < k; i++)
            for (int j = 0; j < k; j++) printf("%d%c", grid[i * k + j], j + 1 < k ? ' ' : '\n');
    }
    return 0;
}

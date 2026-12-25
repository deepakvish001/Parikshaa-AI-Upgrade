#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_node(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static int sorted_unique(const int* values, int n, int* out) {
    memcpy(out, values, n * sizeof(int));
    qsort(out, n, sizeof(int), by_value);
    int size = 1;
    for (int i = 1; i < n; i++)
        if (out[i] != out[size - 1]) out[size++] = out[i];
    return size;
}

/* parcel i lies on row r[i], column c[i]. Returns how many parcels can be picked up. */
int most_removable(int n, const int* r, const int* c) {
    int* rows = (int*)malloc(n * sizeof(int));
    int* cols = (int*)malloc(n * sizeof(int));
    int row_count = sorted_unique(r, n, rows);
    int col_count = sorted_unique(c, n, cols);
    int nodes = row_count + col_count, joins = 0;
    int* parent = (int*)malloc(nodes * sizeof(int));
    for (int i = 0; i < nodes; i++) parent[i] = i;
    for (int i = 0; i < n; i++) {
        int row = (int)((int*)bsearch(&r[i], rows, row_count, sizeof(int), by_value) - rows);
        int col = row_count + (int)((int*)bsearch(&c[i], cols, col_count, sizeof(int), by_value) - cols);
        int a = find_node(parent, row), b = find_node(parent, col);
        if (a != b) {
            parent[a] = b;
            joins++;
        }
    }
    free(rows);
    free(cols);
    free(parent);
    return n - (nodes - joins);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* r = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d %d", &r[i], &c[i]) != 2) return 0;
    printf("%d\n", most_removable(n, r, c));
    free(r);
    free(c);
    return 0;
}

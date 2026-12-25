#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* p holds the pages of book 0, copies[j - 1] = {f, x, v} of book j. Fills order[0..q] with the book numbers. */
void shelf_order(int n, const int* p, int q, const int (*copies)[3], int* order) {
    int height = 0;
    while ((1 << height) < n) height++;
    int size = 1 << height;
    /* nodes 1..2*size-1: the tree of book 0; then height + 1 new nodes for each copy, from its root down */
    int end = 2 * size + q * (height + 1);
    int* left = calloc(end, sizeof(int));
    int* right = calloc(end, sizeof(int));
    int* rank = calloc(end, sizeof(int));
    int* root = calloc(q + 1, sizeof(int));
    int* blocks = malloc((size + q + 1) * sizeof(int));
    long long* pairs = malloc((size + q + 1) * sizeof(long long));
    long long* sorted = malloc((size + q + 1) * sizeof(long long));
    for (int i = 1; i < size; i++) {
        left[i] = 2 * i;
        right[i] = 2 * i + 1;
    }
    for (int i = 0; i < n; i++) rank[size + i] = p[i];
    root[0] = 1;
    int node = 2 * size;
    for (int j = 1; j <= q; j++) {
        const int* c = copies[j - 1];
        int old = root[c[0]];
        root[j] = node;
        for (int d = height - 1; d >= 0; d--, node++) {
            if ((c[1] - 1) >> d & 1) {
                left[node] = left[old];
                right[node] = node + 1;
                old = right[old];
            } else {
                left[node] = node + 1;
                right[node] = right[old];
                old = left[old];
            }
        }
        rank[node++] = c[2];
    }
    const long long base = 200001; /* larger than every rank */
    for (int d = height - 1; d >= 0; d--) {
        int many = 0;
        for (int b = 1 << d; b < (2 << d); b++) blocks[many++] = b;
        for (int b = 2 * size + d; b < end; b += height + 1) blocks[many++] = b;
        for (int i = 0; i < many; i++) sorted[i] = pairs[i] = rank[left[blocks[i]]] * base + rank[right[blocks[i]]];
        qsort(sorted, many, sizeof(long long), by_value);
        int kinds = 0;
        for (int i = 0; i < many; i++) {
            if (i == 0 || sorted[i] != sorted[kinds - 1]) sorted[kinds++] = sorted[i];
        }
        for (int i = 0; i < many; i++) {
            int lo = 0, hi = kinds - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (sorted[mid] < pairs[i]) lo = mid + 1;
                else hi = mid;
            }
            rank[blocks[i]] = lo;
        }
    }
    long long* keys = malloc((q + 1) * sizeof(long long));
    for (int j = 0; j <= q; j++) keys[j] = rank[root[j]] * base + j;
    qsort(keys, q + 1, sizeof(long long), by_value);
    for (int j = 0; j <= q; j++) order[j] = (int)(keys[j] % base);
    free(left); free(right); free(rank); free(root); free(blocks); free(pairs); free(sorted); free(keys);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int (*copies)[3] = malloc(q * sizeof(*copies));
    for (int j = 0; j < q; j++) scanf("%d %d %d", &copies[j][0], &copies[j][1], &copies[j][2]);
    int* order = malloc((q + 1) * sizeof(int));
    shelf_order(n, p, q, (const int (*)[3])copies, order);
    for (int j = 0; j <= q; j++) printf("%d%c", order[j], j < q ? ' ' : '\n');
    return 0;
}

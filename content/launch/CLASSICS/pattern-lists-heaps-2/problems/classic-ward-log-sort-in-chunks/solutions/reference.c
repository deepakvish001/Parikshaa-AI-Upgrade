#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* sift the run at place i of the heap down; key is the front value of each run */
static void sink(int* heap, int size, int i, const int* src, const long long* pos) {
    while (2 * i + 1 < size) {
        int child = 2 * i + 1;
        if (child + 1 < size && src[pos[heap[child + 1]]] < src[pos[heap[child]]]) child++;
        if (src[pos[heap[i]]] <= src[pos[heap[child]]]) break;
        int t = heap[i];
        heap[i] = heap[child];
        heap[child] = t;
        i = child;
    }
}

/* Sorts lines in place. Returns the number of merge passes. */
int external_sort(int* lines, int n, int m, int f) {
    for (long long i = 0; i < n; i += m)
        qsort(lines + i, (size_t)(n - i < m ? n - i : m), sizeof(int), by_value);
    int* src = (int*)malloc(n * sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    int* heap = (int*)malloc(n * sizeof(int));
    long long* pos = (long long*)malloc(n * sizeof(long long));
    long long* end = (long long*)malloc(n * sizeof(long long));
    memcpy(src, lines, n * sizeof(int));
    int passes = 0;
    for (long long len = m; len < n; len *= f) {
        for (long long start = 0; start < n; start += len * f) {
            long long stop = start + len * f < n ? start + len * f : n;
            int size = 0;
            for (long long i = start; i < stop; i += len) {
                pos[size] = i;
                end[size] = i + len < stop ? i + len : stop;
                heap[size] = size;
                size++;
            }
            for (int i = size / 2 - 1; i >= 0; i--) sink(heap, size, i, src, pos);
            long long at = start;
            while (size > 0) {
                int run = heap[0];
                out[at++] = src[pos[run]++];
                if (pos[run] == end[run]) heap[0] = heap[--size];
                sink(heap, size, 0, src, pos);
            }
        }
        int* swap = src;
        src = out;
        out = swap;
        passes++;
    }
    memcpy(lines, src, n * sizeof(int));
    free(src);
    free(out);
    free(heap);
    free(pos);
    free(end);
    return passes;
}

int main(void) {
    int n, m, f;
    if (scanf("%d %d %d", &n, &m, &f) != 3) return 0;
    int* lines = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &lines[i]);
    printf("%d\n", external_sort(lines, n, m, f));
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", lines[i]);
    printf("\n");
    free(lines);
    return 0;
}

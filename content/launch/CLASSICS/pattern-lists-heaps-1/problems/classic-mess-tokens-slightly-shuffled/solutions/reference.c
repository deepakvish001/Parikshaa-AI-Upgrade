#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every token is at most k places from its sorted place. Sort the array in place. */
void sort_nearly(int n, int k, int* tokens) {
    int* heap = (int*)malloc((k + 2) * sizeof(int));
    int size = 0, done = 0;
    for (int i = 0; i < n + k; i++) {
        if (i < n) {
            int x = tokens[i];
            int c = size++;
            while (c > 0 && heap[(c - 1) / 2] > x) {
                heap[c] = heap[(c - 1) / 2];
                c = (c - 1) / 2;
            }
            heap[c] = x;
        }
        if (size > 0 && (size > k || i >= n)) {
            tokens[done++] = heap[0];
            int last = heap[--size];
            int p = 0;
            while (2 * p + 1 < size) {
                int c = 2 * p + 1;
                if (c + 1 < size && heap[c + 1] < heap[c]) c++;
                if (heap[c] >= last) break;
                heap[p] = heap[c];
                p = c;
            }
            heap[p] = last;
        }
    }
    free(heap);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* tokens = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &tokens[i]) != 1) return 0;
    }
    sort_nearly(n, k, tokens);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", tokens[i]);
    printf("\n");
    free(tokens);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void push(int* heap, int* size, int value) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2] > value) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = value;
}
static int pop(int* heap, int* size) {
    int top = heap[0], last = heap[--*size], i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= last) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}
/* Writes the cut-off height after every tree into answer. */
void cut_offs(const int* h, int n, int* answer) {
    int* tall = (int*)malloc((n + 1) * sizeof(int));
    int* rest = (int*)malloc((n + 1) * sizeof(int));
    int tall_size = 0, rest_size = 0;
    for (int t = 1; t <= n; t++) {
        int x = h[t - 1];
        if (tall_size > 0 && x > tall[0]) {
            push(tall, &tall_size, x);
            x = pop(tall, &tall_size);
        }
        push(rest, &rest_size, -x);
        if (tall_size < (t + 2) / 3) push(tall, &tall_size, -pop(rest, &rest_size));
        answer[t - 1] = tall[0];
    }
    free(tall);
    free(rest);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    cut_offs(h, n, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    free(h);
    free(answer);
    return 0;
}

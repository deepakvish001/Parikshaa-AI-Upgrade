#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void push(int* heap, int* size, int v) {
    int at = (*size)++;
    while (at > 0 && heap[(at - 1) / 2] > v) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = v;
}

static int pop(int* heap, int* size) {
    int top = heap[0], last = heap[--(*size)], at = 0;
    while (2 * at + 1 < *size) {
        int child = 2 * at + 1;
        if (child + 1 < *size && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= last) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = last;
    return top;
}

/* Writes the hook of every return into answer, then the number of keys on a wrong hook. Returns how many were written. */
int key_board(int n, int q, const int* kind, const int* room, int* answer) {
    int* where = (int*)malloc((n + 1) * sizeof(int));
    int* heap = (int*)malloc((n + 1) * sizeof(int));
    int size = 0, count = 0, wrong = 0;
    for (int x = 0; x <= n; x++) where[x] = x;
    for (int i = 0; i < q; i++) {
        int x = room[i];
        if (kind[i] == 1) {
            push(heap, &size, where[x]);
            where[x] = 0;
        } else {
            where[x] = pop(heap, &size);
            answer[count++] = where[x];
        }
    }
    for (int x = 1; x <= n; x++)
        if (where[x] != 0 && where[x] != x) wrong++;
    answer[count++] = wrong;
    free(where);
    free(heap);
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* kind = (int*)malloc(q * sizeof(int));
    int* room = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc((q + 1) * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &kind[i], &room[i]);
    int count = key_board(n, q, kind, room, answer);
    for (int i = 0; i < count; i++) printf("%d\n", answer[i]);
    free(kind);
    free(room);
    free(answer);
    return 0;
}

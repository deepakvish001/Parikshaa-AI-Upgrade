#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void push(int* heap, int* size, const int* r, int i) {
    int at = (*size)++;
    while (at > 0 && r[heap[(at - 1) / 2]] > r[i]) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = i;
}

static int pop(int* heap, int* size, const int* r) {
    int top = heap[0], last = heap[--(*size)], at = 0;
    while (2 * at + 1 < *size) {
        int child = 2 * at + 1;
        if (child + 1 < *size && r[heap[child + 1]] < r[heap[child]]) child++;
        if (r[heap[child]] >= r[last]) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = last;
    return top;
}

/* h[i] and r[i] are the hostel and roll number of the i-th student. Writes the smallest line into line. */
void best_line(int n, const int* h, const int* r, int* line) {
    int* nxt = (int*)malloc(n * sizeof(int));
    int* last = (int*)malloc((n + 1) * sizeof(int));
    int* heap = (int*)malloc(n * sizeof(int));
    int size = 0, done = 0;
    for (int i = 0; i <= n; i++) last[i] = -1;
    for (int i = 0; i < n; i++) {
        nxt[i] = -1;
        if (last[h[i]] >= 0) nxt[last[h[i]]] = i;
        else push(heap, &size, r, i);
        last[h[i]] = i;
    }
    while (size > 0) {
        int i = pop(heap, &size, r);
        line[done++] = r[i];
        if (nxt[i] >= 0) push(heap, &size, r, nxt[i]);
    }
    free(nxt);
    free(last);
    free(heap);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    int* line = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    best_line(n, h, r, line);
    for (int i = 0; i < n; i++) printf("%d ", line[i]);
    printf("\n");
    free(h);
    free(r);
    free(line);
    return 0;
}

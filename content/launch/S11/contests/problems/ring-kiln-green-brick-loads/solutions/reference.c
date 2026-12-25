#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int heap[100000];
static int heap_size = 0;
static void heap_push(int v) {
    int i = heap_size++;
    while (i > 0 && heap[(i - 1) / 2] > v) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = v;
}
static void heap_pop(void) {
    int v = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= v) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = v;
}
/* cap has n numbers, load j has stretch l[j]..r[j] with chambers from 1. Returns the number placed. */
int max_loads(int n, const int* cap, int m, const int* l, const int* r) {
    int* head = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int j = 0; j < m; j++) {
        next[j] = head[l[j] - 1];
        head[l[j] - 1] = j;
    }
    int done = 0;
    for (int step = 0; step < 2 * n; step++) {
        int i = step % n;
        for (int j = head[i]; j >= 0; j = next[j]) heap_push(step + (r[j] - l[j] + n) % n);
        while (heap_size > 0 && heap[0] < step) heap_pop();
        int room = cap[i];
        while (room > 0 && heap_size > 0) {
            heap_pop();
            room--;
            if (step >= n) done++;
        }
    }
    free(head);
    free(next);
    return done;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* cap = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cap[i]);
    int* l = (int*)malloc(m * sizeof(int));
    int* r = (int*)malloc(m * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d", &l[j], &r[j]);
    printf("%d\n", max_loads(n, cap, m, l, r));
    return 0;
}

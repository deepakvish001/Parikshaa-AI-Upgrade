#include <stdio.h>
#include <stdlib.h>

/* C has no priority queue, so this is a small binary min-heap of heads. Each head is
   (value, list, position); heads compare by value, then by list. Values fit in int. */
typedef struct { int v, i, j; } Head;
static Head *heap;
static int hs;

static int less(Head a, Head b) { return a.v != b.v ? a.v < b.v : a.i < b.i; }

static void push(Head h) {
    int c = hs++;
    heap[c] = h;
    while (c > 0 && less(heap[c], heap[(c - 1) / 2])) {
        Head t = heap[c]; heap[c] = heap[(c - 1) / 2]; heap[(c - 1) / 2] = t;
        c = (c - 1) / 2;
    }
}

static Head pop(void) {
    Head top = heap[0];
    heap[0] = heap[--hs];
    int c = 0;
    for (;;) {
        int l = 2 * c + 1, r = l + 1, s = c;
        if (l < hs && less(heap[l], heap[s])) s = l;
        if (r < hs && less(heap[r], heap[s])) s = r;
        if (s == c) break;
        Head t = heap[c]; heap[c] = heap[s]; heap[s] = t;
        c = s;
    }
    return top;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int **lists = malloc(sizeof(int *) * (size_t)m);
    int *lens = malloc(sizeof(int) * (size_t)m);
    long total = 0;
    for (int i = 0; i < m; i++) {
        if (scanf("%d", &lens[i]) != 1) return 0;
        lists[i] = malloc(sizeof(int) * (size_t)(lens[i] + 1));
        for (int j = 0; j < lens[i]; j++)
            if (scanf("%d", &lists[i][j]) != 1) return 0;
        total += lens[i];
    }
    heap = malloc(sizeof(Head) * (size_t)(m + 1));
    hs = 0;
    for (int i = 0; i < m; i++)
        if (lens[i] > 0) push((Head){lists[i][0], i, 0});
    char *out = malloc((size_t)total * 12 + 2);
    size_t len = 0;
    while (hs > 0) {
        Head h = pop();
        len += (size_t)sprintf(out + len, "%d ", h.v);
        if (h.j + 1 < lens[h.i]) push((Head){lists[h.i][h.j + 1], h.i, h.j + 1});
    }
    out[len - 1] = '\n';
    fwrite(out, 1, len, stdout);
    return 0;
}

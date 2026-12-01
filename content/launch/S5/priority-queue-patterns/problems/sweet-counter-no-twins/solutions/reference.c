#include <stdio.h>
#include <stdlib.h>

/* A heap of kinds. "better(x, y)": x has more plates left, or the same and a smaller number.
   A kind's count is changed only while it is outside the heap. */
static int *left, *heap;
static int hn = 0;

static int better(int x, int y) {
    if (left[x] != left[y]) return left[x] > left[y];
    return x < y;
}

static void heap_push(int x) {
    int i = hn++;
    heap[i] = x;
    while (i > 0 && better(heap[i], heap[(i - 1) / 2])) {
        int t = heap[i]; heap[i] = heap[(i - 1) / 2]; heap[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static int heap_pop(void) {
    int top = heap[0];
    heap[0] = heap[--hn];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, best = i;
        if (l < hn && better(heap[l], heap[best])) best = l;
        if (r < hn && better(heap[r], heap[best])) best = r;
        if (best == i) break;
        int t = heap[i]; heap[i] = heap[best]; heap[best] = t;
        i = best;
    }
    return top;
}

/* Fills row and returns its length, or -1 if no good row exists. */
int arrange_row(const int *c, int n, int *row) {
    left = malloc(sizeof(int) * n);
    heap = malloc(sizeof(int) * n);
    hn = 0;
    for (int k = 0; k < n; k++) { left[k] = c[k]; heap_push(k); }
    int len = 0, prev = -1;
    while (hn > 0) {
        int k = heap_pop();
        if (k == prev) {
            if (hn == 0) { len = -1; break; } /* only that kind is left */
            int second = heap_pop();
            heap_push(k);
            k = second;
        }
        row[len++] = k + 1;
        left[k]--;
        if (left[k] > 0) heap_push(k);
        prev = k;
    }
    free(left);
    free(heap);
    return len;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *c = malloc(sizeof(int) * n);
    long long total = 0;
    for (int i = 0; i < n; i++) { scanf("%d", &c[i]); total += c[i]; }
    int *row = malloc(sizeof(int) * total);
    int len = arrange_row(c, n, row);
    if (len < 0) {
        printf("-1\n");
    } else {
        for (int i = 0; i < len; i++) printf(i ? " %d" : "%d", row[i]);
        printf("\n");
    }
    return 0;
}

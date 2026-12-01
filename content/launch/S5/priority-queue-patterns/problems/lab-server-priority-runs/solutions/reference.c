#include <stdio.h>
#include <stdlib.h>

static long long *A, *D;
static int *P;

/* Arrival order: by arrival time, then by id. */
static int by_arrival(const void *x, const void *y) {
    int i = *(const int *)x, j = *(const int *)y;
    if (A[i] != A[j]) return A[i] < A[j] ? -1 : 1;
    return i - j;
}

/* The waiting room: a heap of job ids. "first" says which job runs earlier:
   higher priority, then earlier arrival, then smaller id. */
static int *heap;
static int hn = 0;

static int first(int i, int j) {
    if (P[i] != P[j]) return P[i] > P[j];
    if (A[i] != A[j]) return A[i] < A[j];
    return i < j;
}

static void heap_push(int x) {
    int i = hn++;
    heap[i] = x;
    while (i > 0 && first(heap[i], heap[(i - 1) / 2])) {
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
        if (l < hn && first(heap[l], heap[best])) best = l;
        if (r < hn && first(heap[r], heap[best])) best = r;
        if (best == i) break;
        int t = heap[i]; heap[i] = heap[best]; heap[best] = t;
        i = best;
    }
    return top;
}

/* Fills done[0..n-1] with the run order (ids from 1) and returns the total waiting time. */
long long run_order(int n, int *done) {
    int *order = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) order[i] = i;
    qsort(order, n, sizeof(int), by_arrival);
    heap = malloc(sizeof(int) * n);
    hn = 0;
    long long t = 0, wait = 0;
    int ptr = 0, cnt = 0;
    while (cnt < n) {
        if (hn == 0 && A[order[ptr]] > t) t = A[order[ptr]]; /* idle until the next arrival */
        while (ptr < n && A[order[ptr]] <= t) heap_push(order[ptr++]);
        int i = heap_pop();
        wait += t - A[i];
        t += D[i];
        done[cnt++] = i + 1;
    }
    free(order);
    free(heap);
    return wait;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    A = malloc(sizeof(long long) * n);
    D = malloc(sizeof(long long) * n);
    P = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%lld %lld %d", &A[i], &D[i], &P[i]);
    int *done = malloc(sizeof(int) * n);
    long long wait = run_order(n, done);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", done[i]);
    printf("\n%lld\n", wait);
    return 0;
}

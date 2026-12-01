#include <stdio.h>
#include <stdlib.h>

/* A heap of order ids. "first(x, y)": x has the larger amount, or the same and a smaller id. */
static long long *amount;
static char *state; /* 0 active, 1 served, 2 cancelled */
static int *heap;
static int hn = 0, placed = 0, active = 0;

static int first(int x, int y) {
    if (amount[x] != amount[y]) return amount[x] > amount[y];
    return x < y;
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

void add_order(long long x) {
    int oid = ++placed;
    amount[oid] = x;
    heap_push(oid);
    active++;
}

void cancel_order(int oid) {
    if (state[oid] == 0) { state[oid] = 2; active--; } /* lazy: only mark it */
}

/* Returns the id of the served order, or -1 if no order is active. */
int serve_next(void) {
    while (hn > 0 && state[heap[0]] != 0) heap_pop(); /* throw away dead entries */
    if (hn == 0) return -1;
    int oid = heap_pop();
    state[oid] = 1;
    active--;
    return oid;
}

int active_count(void) { return active; }

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    amount = malloc(sizeof(long long) * (q + 1));
    heap = malloc(sizeof(int) * (q + 1));
    state = calloc(q + 1, 1);
    char op[4];
    for (int t = 0; t < q; t++) {
        if (scanf("%3s", op) != 1) break;
        if (op[0] == 'a') {
            long long x;
            if (scanf("%lld", &x) != 1) break;
            add_order(x);
        } else if (op[0] == 'c') {
            int oid;
            if (scanf("%d", &oid) != 1) break;
            cancel_order(oid);
        } else if (op[0] == 's') {
            int oid = serve_next();
            if (oid < 0) printf("EMPTY\n");
            else printf("%d\n", oid);
        } else {
            printf("%d\n", active_count());
        }
    }
    return 0;
}

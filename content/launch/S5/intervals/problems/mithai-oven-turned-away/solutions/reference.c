#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int l, r, idx;
} Order;

/* by start, then by register position: equal starts keep the register order */
static int by_start(const void* a, const void* b) {
    const Order* x = (const Order*)a;
    const Order* y = (const Order*)b;
    if (x->l != y->l) return (x->l > y->l) - (x->l < y->l);
    return (x->idx > y->idx) - (x->idx < y->idx);
}

/* a binary min-heap of the end times of the busy ovens */
static int heap[50005], hn;

static void push(int v) {
    int i = hn++;
    heap[i] = v;
    while (i > 0 && heap[(i - 1) / 2] > heap[i]) {
        int p = (i - 1) / 2, tmp = heap[p];
        heap[p] = heap[i];
        heap[i] = tmp;
        i = p;
    }
}

static void pop(void) {
    heap[0] = heap[--hn];
    int i = 0;
    for (;;) {
        int s = i, a = 2 * i + 1, b = 2 * i + 2;
        if (a < hn && heap[a] < heap[s]) s = a;
        if (b < hn && heap[b] < heap[s]) s = b;
        if (s == i) break;
        int tmp = heap[s];
        heap[s] = heap[i];
        heap[i] = tmp;
        i = s;
    }
}

/* Returns how many orders are turned away when k ovens serve the orders by start time. */
int turned_away(Order* orders, int n, int k) {
    qsort(orders, n, sizeof(Order), by_start);
    hn = 0;
    int away = 0;
    for (int i = 0; i < n; i++) {
        while (hn > 0 && heap[0] <= orders[i].l) pop(); /* free again */
        if (hn < k) push(orders[i].r);
        else away++;
    }
    return away;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    Order* orders = (Order*)malloc(sizeof(Order) * 50001);
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        for (int i = 0; i < n; i++) {
            scanf("%d %d", &orders[i].l, &orders[i].r);
            orders[i].idx = i;
        }
        printf("%d\n", turned_away(orders, n, k));
    }
    free(orders);
    return 0;
}

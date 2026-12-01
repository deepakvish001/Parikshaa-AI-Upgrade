#include <stdio.h>
#include <stdlib.h>

/* A min-heap of tickets (price, bags) ordered by price, written by hand because C has no priority queue. */
typedef struct {
    long long q, k;
} Ticket;

static Ticket *heap;
static int heap_size;

static void heap_push(long long q, long long k) {
    int i = heap_size++;
    heap[i].q = q;
    heap[i].k = k;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap[p].q <= heap[i].q) break;
        Ticket tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
        i = p;
    }
}

static Ticket heap_pop(void) {
    Ticket top = heap[0];
    heap[0] = heap[--heap_size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < heap_size && heap[l].q < heap[b].q) b = l;
        if (r < heap_size && heap[r].q < heap[b].q) b = r;
        if (b == i) break;
        Ticket tmp = heap[b]; heap[b] = heap[i]; heap[i] = tmp;
        i = b;
    }
    return top;
}

/* Sell against the cheapest tickets while they are below today's price; then push an undo
   ticket for what was sold and a ticket for today's own bags. */
long long best_profit(const long long *price, const long long *cap, int n) {
    heap_size = 0;
    long long profit = 0;
    for (int i = 0; i < n; i++) {
        long long p = price[i], c = cap[i], sold = 0;
        while (sold < c && heap_size > 0 && heap[0].q < p) {
            Ticket top = heap_pop();
            long long x = top.k < c - sold ? top.k : c - sold;
            profit += (p - top.q) * x;
            sold += x;
            if (top.k > x) heap_push(top.q, top.k - x);
        }
        if (sold > 0) heap_push(p, sold);
        heap_push(p, c);
    }
    return profit;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int cap_n = 50005;
    heap = malloc(sizeof(Ticket) * 3 * cap_n);
    long long *price = malloc(sizeof(long long) * cap_n);
    long long *cap = malloc(sizeof(long long) * cap_n);
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int j = 0; j < n; j++)
            if (scanf("%lld", &price[j]) != 1) return 0;
        for (int j = 0; j < n; j++)
            if (scanf("%lld", &cap[j]) != 1) return 0;
        printf("%lld\n", best_profit(price, cap, n));
    }
    return 0;
}

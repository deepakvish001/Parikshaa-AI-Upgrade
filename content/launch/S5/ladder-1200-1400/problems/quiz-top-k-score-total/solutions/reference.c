#include <stdio.h>
#include <stdlib.h>

/* A binary heap of ints; sign = 1 makes it a min-heap, sign = -1 a max-heap. */
typedef struct {
    int *a;
    int size, sign;
} Heap;

static int before(Heap *h, int x, int y) { return h->sign > 0 ? x < y : x > y; }

static void heap_push(Heap *h, int x) {
    int i = h->size++;
    h->a[i] = x;
    while (i > 0 && before(h, h->a[i], h->a[(i - 1) / 2])) {
        int p = (i - 1) / 2, t = h->a[i];
        h->a[i] = h->a[p];
        h->a[p] = t;
        i = p;
    }
}

static int heap_pop(Heap *h) {
    int top = h->a[0];
    h->a[0] = h->a[--h->size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, m = i;
        if (l < h->size && before(h, h->a[l], h->a[m])) m = l;
        if (r < h->size && before(h, h->a[r], h->a[m])) m = r;
        if (m == i) break;
        int t = h->a[i];
        h->a[i] = h->a[m];
        h->a[m] = t;
        i = m;
    }
    return top;
}

/* top: min-heap of the k best scores on the board; rest: max-heap of the others.
   Removed scores stay inside a heap until they reach its top: gone_top / gone_rest count them. */
static Heap top, rest;
static int *gone_top, *gone_rest;
static int K, top_n = 0, rest_n = 0;
static long long top_sum = 0;

static void clean(void) {
    while (top.size > 0 && gone_top[top.a[0]] > 0) gone_top[heap_pop(&top)]--;
    while (rest.size > 0 && gone_rest[rest.a[0]] > 0) gone_rest[heap_pop(&rest)]--;
}

void board_add(int x) {
    clean();
    if (top_n < K) {
        heap_push(&top, x);
        top_n++;
        top_sum += x;
    } else if (x > top.a[0]) {
        /* x joins the best k; the smallest of them moves down to rest. */
        int low = heap_pop(&top);
        heap_push(&rest, low);
        rest_n++;
        heap_push(&top, x);
        top_sum += x - low;
    } else {
        heap_push(&rest, x);
        rest_n++;
    }
}

void board_remove(int x) {
    clean();
    if (top_n > 0 && x >= top.a[0]) {
        /* x is one of the best k: mark it gone, then the best of rest moves up. */
        gone_top[x]++;
        top_n--;
        top_sum -= x;
        clean();
        if (rest_n > 0) {
            int up = heap_pop(&rest);
            rest_n--;
            heap_push(&top, up);
            top_n++;
            top_sum += up;
        }
    } else {
        gone_rest[x]++;
        rest_n--;
    }
}

long long board_best_sum(void) { return top_sum; }

int main(void) {
    int q;
    if (scanf("%d %d", &q, &K) != 2) return 0;
    top.a = malloc((q + 1) * sizeof(int));
    top.size = 0;
    top.sign = 1;
    rest.a = malloc((q + 1) * sizeof(int));
    rest.size = 0;
    rest.sign = -1;
    gone_top = calloc(1000001, sizeof(int));
    gone_rest = calloc(1000001, sizeof(int));
    for (int i = 0; i < q; i++) {
        int op, x;
        scanf("%d", &op);
        if (op == 1) {
            scanf("%d", &x);
            board_add(x);
        } else if (op == 2) {
            scanf("%d", &x);
            board_remove(x);
        } else {
            printf("%lld\n", board_best_sum());
        }
    }
    return 0;
}

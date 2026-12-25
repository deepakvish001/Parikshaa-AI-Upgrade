#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int k, l, r, b;
} Order;
#define TOP 1000000000
typedef struct {
    int low, high; /* turns x into min(max(x, low), high) */
} Clamp;

static int on(Clamp c, int x) {
    if (x < c.low) x = c.low;
    return x > c.high ? c.high : x;
}

static Clamp both(Clamp a, Clamp b) {
    Clamp c = {on(b, a.low), on(b, a.high)};
    return c;
}

static int decides(Clamp c, int need) { return c.low >= need || c.high < need; }

/* Writes the q totals into answer. */
void totals_without_one(int n, const int* h, int q, const Order* orders, long long* answer) {
    int size = 1;
    while (size < q) size *= 2;
    const Clamp none = {-1, TOP};
    Clamp* tree = malloc(2 * size * sizeof(Clamp));
    for (int i = 0; i < 2 * size; i++) tree[i] = none;
    /* the orders that start or end at each well, as linked lists */
    int *head = malloc((n + 2) * sizeof(int)), *after = malloc(2 * q * sizeof(int));
    for (int i = 0; i < n + 2; i++) head[i] = -1;
    for (int i = 0; i < q; i++) {
        int l = orders[i].l, r = orders[i].r + 1;
        after[2 * i] = head[l];
        head[l] = 2 * i;
        after[2 * i + 1] = head[r];
        head[r] = 2 * i + 1;
        answer[i] = 0;
    }
    long long total = 0;
    for (int well = 1; well <= n; well++) {
        for (int e = head[well]; e >= 0; e = after[e]) {
            Clamp now = none;
            if (e % 2 == 0) {
                if (orders[e / 2].k == 1) now.low = orders[e / 2].b;
                else now.high = orders[e / 2].b;
            }
            int at = e / 2 + size;
            tree[at] = now;
            for (at /= 2; at; at /= 2) tree[at] = both(tree[2 * at], tree[2 * at + 1]);
        }
        int x = h[well - 1], v = on(tree[1], x);
        total += v;
        for (int need = v; need <= v + 1; need++) {
            /* the last order that alone decides whether the water is at least need */
            if (!decides(tree[1], need)) continue;
            int at = 1;
            while (at < size) at = decides(tree[2 * at + 1], need) ? 2 * at + 1 : 2 * at;
            int order = at - size;
            Clamp rest = none; /* all the other orders together */
            for (; at > 1; at /= 2) rest = at & 1 ? both(tree[at ^ 1], rest) : both(rest, tree[at ^ 1]);
            answer[order] += on(rest, x) - v;
        }
    }
    for (int i = 0; i < q; i++) answer[i] += total;
    free(tree);
    free(head);
    free(after);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* h = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    Order* orders = malloc(q * sizeof(Order));
    for (int i = 0; i < q; i++) scanf("%d %d %d %d", &orders[i].k, &orders[i].l, &orders[i].r, &orders[i].b);
    long long* answer = malloc(q * sizeof(long long));
    totals_without_one(n, h, q, orders, answer);
    for (int i = 0; i < q; i++) printf("%lld ", answer[i]);
    printf("\n");
    return 0;
}

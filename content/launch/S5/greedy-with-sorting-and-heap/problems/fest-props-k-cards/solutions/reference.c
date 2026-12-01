#include <stdio.h>
#include <stdlib.h>

/* A min-heap of (key, index) pairs, written by hand because C has no priority queue.
   Three of them are used: props by full price, props by card price, and the cost of a card. */
typedef struct {
    long long key;
    int idx;
} Item;

typedef struct {
    Item *a;
    int size;
} Heap;

static int less(Item x, Item y) { return x.key < y.key || (x.key == y.key && x.idx < y.idx); }

static void push(Heap *h, long long key, int idx) {
    int i = h->size++;
    h->a[i].key = key;
    h->a[i].idx = idx;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (!less(h->a[i], h->a[p])) break;
        Item tmp = h->a[p]; h->a[p] = h->a[i]; h->a[i] = tmp;
        i = p;
    }
}

static Item pop(Heap *h) {
    Item top = h->a[0];
    h->a[0] = h->a[--h->size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < h->size && less(h->a[l], h->a[b])) b = l;
        if (r < h->size && less(h->a[r], h->a[b])) b = r;
        if (b == i) break;
        Item tmp = h->a[b]; h->a[b] = h->a[i]; h->a[i] = tmp;
        i = b;
    }
    return top;
}

static Heap by_full, by_card, free_card;
static char *bought;

/* Each step buys the cheaper of: the cheapest prop at full price, or the cheapest card price
   plus the cheapest way to get a card (an unused card costs 0; taking one back costs full - card). */
int most_props(const long long *full, const long long *card, int n, int k, long long budget) {
    by_full.size = by_card.size = free_card.size = 0;
    for (int i = 0; i < n; i++) {
        bought[i] = 0;
        push(&by_full, full[i], i);
        push(&by_card, card[i], i);
    }
    for (int j = 0; j < k; j++) push(&free_card, 0, j);
    int count = 0;
    for (;;) {
        while (by_full.size > 0 && bought[by_full.a[0].idx]) pop(&by_full);
        while (by_card.size > 0 && bought[by_card.a[0].idx]) pop(&by_card);
        if (by_full.size == 0) break;
        long long full_cost = by_full.a[0].key;
        int card_ok = free_card.size > 0;
        long long card_cost = card_ok ? by_card.a[0].key + free_card.a[0].key : 0;
        if (card_ok && card_cost < full_cost) {
            if (card_cost > budget) break;
            budget -= card_cost;
            int i = pop(&by_card).idx;
            pop(&free_card);
            push(&free_card, full[i] - card[i], i);
            bought[i] = 1;
        } else {
            if (full_cost > budget) break;
            budget -= full_cost;
            int i = pop(&by_full).idx;
            bought[i] = 1;
        }
        count++;
    }
    return count;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int cap = 50005;
    by_full.a = malloc(sizeof(Item) * cap);
    by_card.a = malloc(sizeof(Item) * cap);
    free_card.a = malloc(sizeof(Item) * cap);
    bought = malloc(cap);
    long long *full = malloc(sizeof(long long) * cap);
    long long *card = malloc(sizeof(long long) * cap);
    while (t--) {
        int n, k;
        long long m;
        if (scanf("%d %d %lld", &n, &k, &m) != 3) return 0;
        for (int j = 0; j < n; j++)
            if (scanf("%lld %lld", &full[j], &card[j]) != 2) return 0;
        printf("%d\n", most_props(full, card, n, k, m));
    }
    return 0;
}

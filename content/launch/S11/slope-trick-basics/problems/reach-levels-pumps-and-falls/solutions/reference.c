#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A bag with both ends: two heaps of (key, id); a taken id is skipped later. */
typedef struct {
    int key, id;
} Node;

typedef struct {
    Node* top[2]; /* 0: smallest on top, 1: largest on top (keys negated) */
    int used[2];
    char* gone;
    int ids, size;
} Bag;

static void put(Node* h, int* used, int key, int id) {
    int at = (*used)++;
    while (at > 0 && h[(at - 1) / 2].key > key) {
        h[at] = h[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    h[at].key = key;
    h[at].id = id;
}

static void drop(Node* h, int* used) {
    Node last = h[--*used];
    int p = 0;
    while (2 * p + 1 < *used) {
        int c = 2 * p + 1;
        if (c + 1 < *used && h[c + 1].key < h[c].key) c++;
        if (h[c].key >= last.key) break;
        h[p] = h[c];
        p = c;
    }
    h[p] = last;
}

static void add(Bag* b, int x) {
    put(b->top[0], &b->used[0], x, b->ids);
    put(b->top[1], &b->used[1], -x, b->ids);
    b->ids++;
    b->size++;
}

static int take(Bag* b, int side) {
    while (b->gone[b->top[side][0].id]) drop(b->top[side], &b->used[side]);
    int key = b->top[side][0].key;
    b->gone[b->top[side][0].id] = 1;
    drop(b->top[side], &b->used[side]);
    b->size--;
    return side ? -key : key;
}

static Bag make(int room) {
    Bag b;
    b.top[0] = (Node*)malloc(room * sizeof(Node));
    b.top[1] = (Node*)malloc(room * sizeof(Node));
    b.gone = (char*)calloc(room, 1);
    b.used[0] = b.used[1] = b.ids = b.size = 0;
    return b;
}

long long canal_cost(int n, const int* a, const int* u, const int* d) {
    Bag low = make(2 * n + 2), high = make(2 * n + 2);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        add(&low, a[i]);
        add(&high, a[i]);
        int big = take(&low, 1), small = take(&high, 0);
        if (big > small) {
            total += big - small;
            int t = big;
            big = small;
            small = t;
        }
        add(&low, big);
        add(&high, small);
        if (i + 1 == n) break;
        while (low.size > d[i]) take(&low, 0);
        while (high.size > u[i]) take(&high, 1);
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    int* u = (int*)calloc(n, sizeof(int));
    int* d = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &u[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &d[i]);
    printf("%lld\n", canal_cost(n, a, u, d));
    return 0;
}

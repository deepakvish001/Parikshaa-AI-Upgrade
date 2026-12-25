#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* One hash table for all bags: the key is (bag, kind). The cells of a bag are also a linked list. */
#define CELLS (1 << 20)
static long long keys[CELLS], raws[CELLS];
static int link_[CELLS], kinds[CELLS];

static int cell_of(int bag, int kind, int* fresh) {
    long long key = (long long)bag * 50000 + kind + 1;
    unsigned int at = (unsigned int)(((unsigned long long)key * 11400714819323198485ULL) >> 44);
    while (keys[at] != 0 && keys[at] != key) at = (at + 1) & (CELLS - 1);
    *fresh = keys[at] == 0;
    if (*fresh) {
        keys[at] = key;
        kinds[at] = kind;
    }
    return (int)at;
}

typedef struct {
    int id, head, cells;
    long long off, top;
} Bag;
/* up[i], w[i] for i = 2..n and gas[i] for i = 1..n. Return the least cost. */
long long least_sealing(int n, const int* up, const long long* w, const int* gas) {
    Bag* bag = (Bag*)malloc((n + 1) * sizeof(Bag));
    for (int v = 1; v <= n; v++) bag[v] = (Bag){v, -1, 0, 0, 0};
    long long total = 0;
    int ids = n;
    for (int v = n; v >= 1; v--) {
        long long pull = bag[v].top;
        int fresh;
        if (gas[v]) {
            pull = 0;
            for (int x = bag[v].head; x >= 0; x = link_[x])
                if (kinds[x] == gas[v] && raws[x] + bag[v].off > 0) pull = raws[x] + bag[v].off;
            int x = cell_of(++ids, gas[v], &fresh);
            raws[x] = w[v];
            link_[x] = -1;
            bag[v] = (Bag){ids, x, 1, 0, w[v]};
        } else if (bag[v].top > w[v]) {
            bag[v].off -= bag[v].top - w[v];
            bag[v].top = w[v];
        }
        total -= pull;
        if (v == 1) break;
        total += bag[v].top;
        Bag small = bag[v], big = bag[up[v]];
        if (small.cells > big.cells) {
            Bag t = small;
            small = big;
            big = t;
        }
        for (int x = small.head; x >= 0; x = link_[x]) {
            long long extra = raws[x] + small.off;
            if (extra <= 0) continue;
            int y = cell_of(big.id, kinds[x], &fresh);
            if (fresh) {
                raws[y] = -big.off;
                link_[y] = big.head;
                big.head = y;
                big.cells++;
            }
            long long now = raws[y] + big.off > 0 ? raws[y] + big.off + extra : extra;
            raws[y] = now - big.off;
            if (now > big.top) big.top = now;
        }
        bag[up[v]] = big;
    }
    free(bag);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* gas = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    long long* w = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%d", &gas[i]);
    for (int i = 2; i <= n; i++) scanf("%d %lld", &up[i], &w[i]);
    printf("%lld\n", least_sealing(n, up, w, gas));
    free(gas);
    free(up);
    free(w);
    return 0;
}

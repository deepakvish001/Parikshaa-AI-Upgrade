#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long need, net;
} Block;

static int before(const void* x, const void* y) {
    const Block* a = (const Block*)x;
    const Block* b = (const Block*)y;
    int gainA = a->net >= 0, gainB = b->net >= 0;
    if (gainA != gainB) return gainA ? -1 : 1;
    long long p = gainA ? a->need : b->need + b->net;
    long long q = gainA ? b->need : a->need + a->net;
    return (p > q) - (p < q);
}

/* Counter i has t[i] orders; the orders of all counters follow one another in c and r. */
long long min_cash(int k, const int* t, const int* c, const int* r) {
    int total = 0;
    for (int i = 0; i < k; i++) total += t[i];
    Block* blocks = (Block*)malloc(total * sizeof(Block));
    int used = 0, at = 0;
    for (int i = 0; i < k; i++) {
        int bottom = used;
        for (int j = 0; j < t[i]; j++, at++) {
            Block block = {c[at], (long long)r[at] - c[at]};
            while (used > bottom && before(&block, &blocks[used - 1]) < 0) {
                Block first = blocks[--used];
                long long need = block.need - first.net;
                block.need = first.need > need ? first.need : need;
                block.net += first.net;
            }
            blocks[used++] = block;
        }
    }
    /* blocks of one counter are already in order, and equal blocks may be swapped freely */
    qsort(blocks, used, sizeof(Block), before);
    long long start = 0, change = 0;
    for (int i = 0; i < used; i++) {
        if (blocks[i].need - change > start) start = blocks[i].need - change;
        change += blocks[i].net;
    }
    free(blocks);
    return start;
}

int main(void) {
    static int t[100005], c[100005], r[100005];
    int k, at = 0;
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) {
        scanf("%d", &t[i]);
        for (int j = 0; j < t[i]; j++, at++) scanf("%d %d", &c[at], &r[at]);
    }
    printf("%lld\n", min_cash(k, t, c, r));
    return 0;
}

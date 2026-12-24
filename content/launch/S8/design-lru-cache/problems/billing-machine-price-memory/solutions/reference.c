#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100001
/* A circle through node 0: nxt[0] is the newest item, prv[0] the oldest. Size 0 means not stored. */
typedef struct {
    long long space, total;
    int prv[IDS], nxt[IDS], price[IDS], units[IDS];
} Memory;

Memory* memory_new(int space) {
    Memory* m = (Memory*)calloc(1, sizeof(Memory));
    m->space = space;
    return m;
}

static void take_out(Memory* m, int x) {
    m->nxt[m->prv[x]] = m->nxt[x];
    m->prv[m->nxt[x]] = m->prv[x];
}

static void put_first(Memory* m, int x) {
    m->prv[x] = 0;
    m->nxt[x] = m->nxt[0];
    m->prv[m->nxt[0]] = x;
    m->nxt[0] = x;
}

int memory_save(Memory* m, int item, int price, int size) {
    if (m->units[item]) {
        take_out(m, item);
        m->total -= m->units[item];
    }
    m->price[item] = price;
    m->units[item] = size;
    put_first(m, item);
    m->total += size;
    int removed = 0;
    while (m->total > m->space) {
        int old = m->prv[0];
        take_out(m, old);
        m->total -= m->units[old];
        m->units[old] = 0;
        removed++;
    }
    return removed;
}

int memory_look_up(Memory* m, int item) {
    if (!m->units[item]) return -1;
    take_out(m, item);
    put_first(m, item);
    return m->price[item];
}

int main(void) {
    int space, q;
    if (scanf("%d %d", &space, &q) != 2) return 0;
    Memory* memory = memory_new(space);
    while (q--) {
        char op;
        int item, price, units;
        if (scanf(" %c %d", &op, &item) != 2) break;
        if (op == 'L') printf("%d\n", memory_look_up(memory, item));
        else if (scanf("%d %d", &price, &units) == 2) printf("%d\n", memory_save(memory, item, price, units));
    }
    free(memory);
    return 0;
}

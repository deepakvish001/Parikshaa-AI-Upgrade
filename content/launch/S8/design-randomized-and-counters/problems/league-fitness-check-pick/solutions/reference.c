#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* place[id] is the player's place plus one; 0 means not in the pool. */
typedef struct {
    int size;
    int row[80005];
    int place[1000001];
} Pool;

Pool* pool_new(void) {
    return (Pool*)calloc(1, sizeof(Pool));
}

int pool_join(Pool* a, int id) {
    if (a->place[id]) return 0;
    a->row[a->size++] = id;
    a->place[id] = a->size;
    return 1;
}

int pool_leave(Pool* a, int id) {
    if (!a->place[id]) return 0;
    int p = a->place[id] - 1;
    int last = a->row[--a->size];
    a->row[p] = last;
    a->place[last] = p + 1;
    a->place[id] = 0;
    return 1;
}

int pool_pick(Pool* a, int r) {
    return a->size ? a->row[r % a->size] : -1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Pool* pool = pool_new();
    while (q--) {
        char kind;
        int x;
        if (scanf(" %c %d", &kind, &x) != 2) break;
        printf("%d\n", kind == 'J' ? pool_join(pool, x) : kind == 'L' ? pool_leave(pool, x) : pool_pick(pool, x));
    }
    free(pool);
    return 0;
}

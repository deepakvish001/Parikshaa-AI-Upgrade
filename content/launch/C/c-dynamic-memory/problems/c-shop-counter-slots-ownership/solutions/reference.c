#include <stdio.h>
#include <stddef.h>
#include <stdlib.h>

static int held = 0;
static int bad = 0;
static void *kept[20000];
static int kept_n = 0;

typedef union {
    int live;
    max_align_t align;
} Tag;

/* like malloc for one int; it counts the blocks you hold */
void *take(size_t bytes) {
    if (bytes == 0) return NULL;
    Tag *t = malloc(sizeof *t + bytes);
    if (t == NULL || kept_n == 20000) exit(1);
    t->live = 1;
    kept[kept_n++] = t;
    held++;
    return t + 1;
}

/* like free; returning a block twice is counted in bad */
void give_back(void *p) {
    if (p == NULL) return;
    Tag *t = (Tag *)p - 1;
    if (!t->live) {
        bad++;
        return;
    }
    t->live = 0; /* the real free happens when the program ends */
    held--;
}

void remove_parcel(int **slot, int s) {
    give_back(slot[s]);
    slot[s] = NULL;
}

void put_parcel(int **slot, int s, int price) {
    remove_parcel(slot, s);
    slot[s] = take(sizeof *slot[s]);
    *slot[s] = price;
}

void move_parcel(int **slot, int a, int b) {
    if (a == b || slot[a] == NULL) return;
    remove_parcel(slot, b);
    slot[b] = slot[a];
    slot[a] = NULL;
}

void close_counter(int **slot, int m) {
    for (int s = 1; s <= m; s++) remove_parcel(slot, s);
}

int main(void) {
    int m, q;
    static int *slot[101];
    if (scanf("%d %d", &m, &q) != 2) return 0;
    while (q--) {
        int kind, a, b = 0;
        if (scanf("%d %d", &kind, &a) != 2) return 0;
        if (kind != 2 && scanf("%d", &b) != 1) return 0;
        if (kind == 1) put_parcel(slot, a, b);
        else if (kind == 2) remove_parcel(slot, a);
        else move_parcel(slot, a, b);
        long long sum = 0;
        for (int s = 1; s <= m; s++)
            if (slot[s] != NULL) sum += *slot[s];
        printf("%d %lld\n", held, sum);
    }
    close_counter(slot, m);
    printf("%d %d\n", held, bad);
    for (int i = 0; i < kept_n; i++) free(kept[i]);
    return 0;
}

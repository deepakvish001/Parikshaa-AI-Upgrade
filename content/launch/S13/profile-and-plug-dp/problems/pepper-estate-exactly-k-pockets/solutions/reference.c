#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IMPOSSIBLE (-1000000000000000000LL)

#define SLOTS 4096

/* Our own small hash table: a state is 3 bits a plot and one bit for the diagonal plot. */
typedef struct {
    int slot[SLOTS], keys[SLOTS], used;
    long long rows[SLOTS][6]; /* best profit for 0..5 pockets */
} Table;

static long long* row_of(Table* t, int key) {
    unsigned place = (unsigned)key * 2654435769u >> 20;
    while (t->slot[place] >= 0 && t->keys[t->slot[place]] != key) place = (place + 1) % SLOTS;
    if (t->slot[place] < 0) {
        t->slot[place] = t->used;
        t->keys[t->used] = key;
        for (int p = 0; p < 6; p++) t->rows[t->used][p] = IMPOSSIBLE;
        t->used++;
    }
    return t->rows[t->slot[place]];
}

static void clear_table(Table* t) {
    for (int s = 0; s < SLOTS; s++) t->slot[s] = -1;
    t->used = 0;
}

/* Number the groups 1, 2, ... in the order of the border. */
static int packed(const int* groups, int c, int* parts) {
    int name[10] = {0}, key = 0;
    *parts = 0;
    for (int t = 0; t < c; t++) {
        if (groups[t] && !name[groups[t]]) name[groups[t]] = ++*parts;
        key |= name[groups[t]] << (3 * t);
    }
    return key;
}

/* Returns the largest profit with exactly k pockets, or IMPOSSIBLE. */
long long best_purchase(int r, int c, int k, int profit[][8]) {
    Table* layer = (Table*)malloc(sizeof(Table));
    Table* following = (Table*)malloc(sizeof(Table));
    clear_table(layer);
    row_of(layer, 0)[0] = 0;
    long long best = IMPOSSIBLE;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            long long gain = profit[i][j];
            clear_table(following);
            for (int s = 0; s < layer->used; s++) {
                long long* row = layer->rows[s];
                int groups[8], diagonal = layer->keys[s] >> 21 & 1, same = 0, parts;
                for (int t = 0; t < c; t++) groups[t] = layer->keys[s] >> (3 * t) & 7;
                int up = groups[j], left = j > 0 ? groups[j - 1] : 0;
                int before = up > 0 && j < c - 1 ? 1 << 21 : 0; /* the plot above is the next plot's diagonal */
                for (int t = 0; t < c; t++) same += groups[t] == up;
                if (up == 0 || same > 1) {
                    groups[j] = 0;
                    long long* to = row_of(following, packed(groups, c, &parts) | before);
                    for (int p = 0; p <= k; p++)
                        if (row[p] > to[p]) to[p] = row[p];
                }
                for (int t = 0; t < c; t++)
                    if (groups[t] && (groups[t] == up || groups[t] == left)) groups[t] = 9;
                groups[j] = 9;
                int pocket = up > 0 && up == left && !diagonal;
                long long* to = row_of(following, packed(groups, c, &parts) | before);
                for (int p = 0; p + pocket <= k; p++)
                    if (row[p] != IMPOSSIBLE && row[p] + gain > to[p + pocket]) to[p + pocket] = row[p] + gain;
                if (parts == 1 && to[k] > best) best = to[k];
            }
            Table* swap = layer;
            layer = following;
            following = swap;
        }
    }
    free(layer);
    free(following);
    return best;
}

int main(void) {
    static int profit[20][8];
    int r, c, k;
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &profit[i][j]);
    long long best = best_purchase(r, c, k, profit);
    if (best == IMPOSSIBLE) printf("IMPOSSIBLE\n");
    else printf("%lld\n", best);
    return 0;
}

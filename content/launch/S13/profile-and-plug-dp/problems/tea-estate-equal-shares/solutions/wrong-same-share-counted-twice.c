#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* our own hash map: a state to its best price, with open addressing */
#define SIZE 65536
typedef struct {
    long long key[SIZE], price[SIZE];
    int places[SIZE], used;
} Prices;

static Prices maps[2];
static int label[6], size[6];

static void keep(Prices* p, long long state, long long price) {
    int at = (int)(((unsigned long long)state * 0x9E3779B97F4A7C15ULL) >> 48);
    while (p->key[at] != -1 && p->key[at] != state) at = (at + 1) & (SIZE - 1);
    if (p->key[at] == -1) {
        p->key[at] = state;
        p->price[at] = price;
        p->places[p->used++] = at;
    } else if (price < p->price[at]) {
        p->price[at] = price;
    }
}

/* put a new cell of share x with s beds at column j; shares x and y become one */
static void put(Prices* after, int m, int k, int j, int x, int y, int s, long long price) {
    int name[10] = {0}, used = 0;
    long long to = 0;
    for (int c = 0; c < m; c++) {
        int mine = c == j || (label[c] && (label[c] == x || label[c] == y));
        int share = mine ? x : label[c], beds = mine ? s : size[c];
        if (share == 0 || beds == k) continue;
        if (!name[share]) name[share] = ++used;
        to |= (long long)(name[share] << 3 | beds) << (6 * c);
    }
    keep(after, to, price);
}

/* Returns the smallest total price, or -1. */
long long fence_cost(int n, int m, int k, char estate[][8], long long right[][6], long long down[][6]) {
    /* a state has 6 bits for each column: the label of its unfinished share and the size of that share */
    memset(maps, -1, sizeof maps);
    Prices *best = &maps[0], *after = &maps[1];
    best->used = after->used = 0;
    keep(best, 0, 0);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            long long a = j && estate[i][j - 1] == '.' ? right[i][j - 1] : 0;
            long long b = i && estate[i - 1][j] == '.' ? down[i - 1][j] : 0;
            for (int q = 0; q < after->used; q++) after->key[after->places[q]] = -1;
            after->used = 0;
            for (int q = 0; q < best->used; q++) {
                long long state = best->key[best->places[q]], price = best->price[best->places[q]];
                for (int c = 0; c < m; c++) {
                    size[c] = state >> (6 * c) & 7;
                    label[c] = state >> (6 * c + 3) & 7;
                }
                int up = label[j], left = j ? label[j - 1] : 0, leaves = up > 0;
                for (int c = 0; c < m; c++)
                    if (c != j && label[c] == up) leaves = 0;
                if (estate[i][j] == '#') {
                    if (!leaves) put(after, m, k, j, 0, 0, 0, price);
                    continue;
                }
                if (!leaves) put(after, m, k, j, 9, 9, 1, price + a + b);
                if (up && up == left) {
                    if (2 * size[j] < k) put(after, m, k, j, up, up, 2 * size[j] + 1, price);
                    continue;
                }
                if (up && size[j] < k) put(after, m, k, j, up, up, size[j] + 1, price + a);
                if (left && !leaves && size[j - 1] < k) put(after, m, k, j, left, left, size[j - 1] + 1, price + b);
                if (up && left && size[j] + size[j - 1] < k) put(after, m, k, j, up, left, size[j] + size[j - 1] + 1, price);
            }
            Prices* t = best;
            best = after;
            after = t;
        }
    }
    for (int q = 0; q < best->used; q++)
        if (best->key[best->places[q]] == 0) return best->price[best->places[q]];
    return -1;
}

int main(void) {
    static char estate[12][8];
    static long long right[12][6], down[12][6];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%7s", estate[i]);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m - 1; j++) scanf("%lld", &right[i][j]);
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < m; j++) scanf("%lld", &down[i][j]);
    printf("%lld\n", fence_cost(n, m, k, estate, right, down));
    return 0;
}

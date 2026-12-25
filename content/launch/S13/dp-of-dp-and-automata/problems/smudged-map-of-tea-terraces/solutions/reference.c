#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

enum { FAR = 1000, MOST = 8192, SLOTS = 32768 };
typedef struct {
    int d[5][5]; /* walks between the rows of the border column */
} Table;

static Table tables[MOST];
static int known[MOST][32], slot[SLOTS], tables_used;
static long long ways[MOST], after[MOST];

static int id_of(const Table* t) {
    unsigned long long h = 1469598103934665603ULL;
    for (int i = 0; i < 5; i++) {
        for (int j = i; j < 5; j++) h = (h ^ (unsigned)t->d[i][j]) * 1099511628211ULL;
    }
    int at = (int)((h ^ h >> 29) % SLOTS);
    while (slot[at]) {
        if (memcmp(&tables[slot[at] - 1], t, sizeof(Table)) == 0) return slot[at] - 1;
        at = (at + 1) % SLOTS;
    }
    tables[tables_used] = *t;
    for (int x = 0; x < 32; x++) known[tables_used][x] = -1;
    slot[at] = ++tables_used;
    return tables_used - 1;
}

static Table add_column(const Table* t, int mask) {
    Table f;
    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++) {
            f.d[i][j] = FAR;
            if (!(mask >> i & 1) || !(mask >> j & 1)) continue;
            int old = t->d[i][j] + 2 < FAR ? t->d[i][j] + 2 : FAR;
            f.d[i][j] = i == j ? 0 : abs(i - j) == 1 ? 1 : old;
        }
    }
    for (int z = 0; z < 5; z++) {
        for (int i = 0; i < 5; i++) {
            for (int j = 0; j < 5; j++) {
                int way = f.d[i][z] + f.d[z][j];
                if (way < f.d[i][j]) f.d[i][j] = way;
            }
        }
    }
    return f;
}

/* Returns the number of good maps and writes the sum of the shortest lengths. */
long long smudged_maps(int m, int n, char grid[5][32], long long* sum) {
    Table nothing;
    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++) nothing.d[i][j] = FAR;
    }
    ways[id_of(&nothing)] = 1;
    for (int c = n - 1; c >= 0; c--) {
        int must = 0, may = 0, before = tables_used;
        for (int r = 0; r < m; r++) {
            if (grid[r][c] == '.') must |= 1 << r;
            if (grid[r][c] != '#') may |= 1 << r;
        }
        memset(after, 0, sizeof(after));
        for (int s = 0; s < before; s++) {
            if (!ways[s]) continue;
            for (int mask = 0; mask < 1 << m; mask++) {
                if ((mask & must) != must || (mask & may) != mask) continue;
                if (known[s][mask] < 0) {
                    Table f = add_column(&tables[s], mask);
                    known[s][mask] = id_of(&f);
                }
                int to = known[s][mask];
                after[to] = (after[to] + ways[s]) % MOD;
            }
        }
        memcpy(ways, after, sizeof(ways));
    }

    long long good = 0, total = 0;
    for (int s = 0; s < tables_used; s++) {
        int length = tables[s].d[0][m - 1];
        if (ways[s] && length < FAR) {
            good = (good + ways[s]) % MOD;
            total = (total + ways[s] * length) % MOD;
        }
    }
    *sum = total;
    return good;
}

int main(void) {
    int m, n;
    char grid[5][32];
    if (scanf("%d %d", &m, &n) != 2) return 0;
    for (int r = 0; r < m; r++) {
        if (scanf("%31s", grid[r]) != 1) return 0;
    }
    long long sum;
    long long good = smudged_maps(m, n, grid, &sum);
    printf("%lld %lld\n", good, sum);
    return 0;
}

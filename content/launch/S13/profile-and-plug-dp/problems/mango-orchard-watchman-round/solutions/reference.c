#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1000000007
#define SIZE (1 << 15)
/* One table of borders: open addressing with the list of the used places. */
typedef struct {
    int key[SIZE], ways[SIZE], used[SIZE];
    long long cost[SIZE];
    int size;
} Table;

static Table tables[2];

static void add(Table* t, int k, long long total, int plans) {
    int at = (int)((unsigned)k * 2654435769u >> 17);
    while (t->key[at] != -1 && t->key[at] != k) at = (at + 1) & (SIZE - 1);
    if (t->key[at] == -1) {
        t->key[at] = k;
        t->cost[at] = total;
        t->ways[at] = plans;
        t->used[t->size++] = at;
    } else if (total < t->cost[at]) {
        t->cost[at] = total;
        t->ways[at] = plans;
    } else if (total == t->cost[at]) {
        t->ways[at] = (t->ways[at] + plans) % P;
    }
}

/* across[i][j] and down[i][j] are the costs. Returns the cost, or -1 when no round exists, and writes the plans. */
long long watchman_round(int r, int c, char field[][8], long long across[][5], long long down[][5], int* plans) {
    int huts = 0, last_hut = 0;
    for (int i = 0; i < r * c; i++) {
        if (field[i / c][i % c] == '*') {
            huts++;
            last_hut = i;
        }
    }
    *plans = 1;
    if (huts == 1) return 0;
    *plans = 0;
    /* A border has c + 1 cut lanes of 4 bits: below each column, and to the right of the last crossing.
       Code of a cut lane: 0 = not used, else 2 * group + (walks - 1), groups are 1, 2, ... */
    long long best = -1;
    Table *cur = &tables[0], *nxt = &tables[1];
    memset(cur->key, -1, sizeof cur->key);
    memset(nxt->key, -1, sizeof nxt->key);
    cur->size = nxt->size = 0;
    add(cur, 0, 0, 1);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            for (int u = 0; u < nxt->size; u++) nxt->key[nxt->used[u]] = -1;
            nxt->size = 0;
            int water = field[i][j] == '#', hut = field[i][j] == '*';
            int max_down = (!water && i + 1 < r && field[i + 1][j] != '#') ? 2 : 0;
            int max_right = (!water && j + 1 < c && field[i][j + 1] != '#') ? 2 : 0;
            for (int u = 0; u < cur->size; u++) {
                int at = cur->used[u];
                int border = cur->key[at];
                int rest[6];
                for (int t = 0; t <= c; t++) rest[t] = border >> (4 * t) & 15;
                int up = rest[j], left = rest[c];
                rest[j] = rest[c] = 0;
                int came = (up ? (up & 1) + 1 : 0) + (left ? (left & 1) + 1 : 0);
                int group = up ? up >> 1 : left ? left >> 1 : 7;
                if (up && left) {
                    for (int t = 0; t <= c; t++) {
                        if (rest[t] && rest[t] >> 1 == left >> 1) rest[t] = group * 2 + (rest[t] & 1);
                    }
                }
                int more = 0, any = 0;
                for (int t = 0; t <= c; t++) {
                    if (rest[t]) any = 1;
                    if (rest[t] >> 1 == group) more = 1;
                }
                for (int below = 0; below <= max_down; below++) {
                    for (int right = 0; right <= max_right; right++) {
                        int sum = came + below + right;
                        if (sum % 2 || (hut && sum == 0)) continue;
                        long long total = cur->cost[at];
                        if (below) total += below * down[i][j];
                        if (right) total += right * across[i][j];
                        if (came && !below && !right && !more) {
                            /* the group is closed: fine only when nothing else is open */
                            if (any || i * c + j < last_hut) continue;
                            if (best < 0 || total < best) {
                                best = total;
                                *plans = cur->ways[at];
                            } else if (total == best) {
                                *plans = (*plans + cur->ways[at]) % P;
                            }
                            continue;
                        }
                        int b[6];
                        for (int t = 0; t <= c; t++) b[t] = rest[t];
                        if (below) b[j] = group * 2 + below - 1;
                        if (right) b[c] = group * 2 + right - 1;
                        int name[8] = {0}, names = 0, to = 0;
                        for (int t = 0; t <= c; t++) {
                            if (!b[t]) continue;
                            int g = b[t] >> 1;
                            if (!name[g]) name[g] = ++names;
                            to |= (name[g] * 2 + (b[t] & 1)) << (4 * t);
                        }
                        add(nxt, to, total, cur->ways[at]);
                    }
                }
            }
            Table* other = cur;
            cur = nxt;
            nxt = other;
        }
    }
    return best;
}

int main(void) {
    static char field[25][8];
    static long long across[25][5], down[25][5];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%7s", field[i]);
    for (int i = 0; i < r; i++) for (int j = 0; j + 1 < c; j++) scanf("%lld", &across[i][j]);
    for (int i = 0; i + 1 < r; i++) for (int j = 0; j < c; j++) scanf("%lld", &down[i][j]);
    int plans;
    long long cost = watchman_round(r, c, field, across, down, &plans);
    if (cost < 0) printf("-1\n");
    else printf("%lld %d\n", cost, plans);
    return 0;
}

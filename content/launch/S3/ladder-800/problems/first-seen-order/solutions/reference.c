#include <stdio.h>
#include <stdlib.h>

/* No hash map in C: sort (number, position) pairs, count each block of equal numbers and
   remember where the number first appeared, then sort the blocks by that first position. */
typedef struct { int v, pos; } Item;
typedef struct { int v, first, cnt; } Group;

static int by_value(const void *x, const void *y) {
    const Item *a = x, *b = y;
    if (a->v != b->v) return (a->v > b->v) - (a->v < b->v);
    return (a->pos > b->pos) - (a->pos < b->pos);
}

static int by_first(const void *x, const void *y) {
    const Group *a = x, *b = y;
    return (a->first > b->first) - (a->first < b->first);
}

static Item it[100005];
static Group g[100005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)2400000 + (size_t)t * 16);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++) {
            if (scanf("%d", &it[i].v) != 1) return 0;
            it[i].pos = i;
        }
        qsort(it, n, sizeof it[0], by_value);
        int k = 0;
        for (int i = 0; i < n; i++) {
            if (i == 0 || it[i].v != it[i - 1].v) {
                g[k].v = it[i].v;
                g[k].first = it[i].pos;
                g[k].cnt = 0;
                k++;
            }
            g[k - 1].cnt++;
        }
        qsort(g, k, sizeof g[0], by_first);
        pos += sprintf(out + pos, "%d\n", k);
        for (int j = 0; j < k; j++) pos += sprintf(out + pos, j ? " %d" : "%d", g[j].v);
        out[pos++] = '\n';
        for (int j = 0; j < k; j++) pos += sprintf(out + pos, j ? " %d" : "%d", g[j].cnt);
        out[pos++] = '\n';
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}

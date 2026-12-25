#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007

typedef struct {
    int state;
    long long ways;
} Entry;

static int* where_is;
static Entry* following;
static int made;

static void put(int state, long long ways) {
    if (where_is[state] < 0) {
        where_is[state] = made;
        following[made].state = state;
        following[made++].ways = 0;
    }
    Entry* e = &following[where_is[state]];
    e->ways = (e->ways + ways) % MOD;
}

/* The place of the other end of the piece whose end is at place p. */
static int partner_of(int state, int p) {
    int step = (state >> (2 * p) & 3) == 1 ? 1 : -1, depth = 0;
    while (1) {
        int d = state >> (2 * p) & 3;
        if (d == 1) depth++;
        if (d == 2) depth--;
        if (depth == 0) return p;
        p += step;
    }
}

static char sign_at(int r, int c, char grid[][10], int i, int j) {
    char x = grid[i][j], y = grid[r - 1 - i][c - 1 - j];
    if (x == '#' || y == '#') return '#';
    return x == '*' || y == '*' ? '*' : '.';
}

/* Glue the state to its turned copy through the middle. Is the result one loop? */
static int one_loop(int state, int c, int odd, const char* middle) {
    /* nodes 0..c-1: open ends above the middle; nodes c..2c-1: open ends below it */
    int arc[16], link_to[16], ends = 0, carried = -1;
    for (int k = 0; k < 16; k++) arc[k] = link_to[k] = -1;
    for (int j = 0; j < c; j++) {
        if (state >> (2 * j) & 3) {
            int other = partner_of(state, j);
            arc[j] = other;
            arc[2 * c - 1 - j] = 2 * c - 1 - other;
            ends += 2;
        }
    }
    for (int j = 0; j < c; j++) {
        int above = arc[j] >= 0, below = arc[c + j] >= 0;
        if (!odd) {
            if (above != below) return 0;
            link_to[j] = c + j;
            link_to[c + j] = j;
            continue;
        }
        if (above && below && carried >= 0) return 0;
        int used = above || below || carried >= 0;
        if (middle[j] == (used ? '#' : '*')) return 0;
        int end = above ? j : c + j;
        if (above && below) {
            link_to[j] = c + j;
            link_to[c + j] = j;
        } else if ((above || below) && carried < 0) {
            carried = end;
        } else if (above || below) {
            link_to[carried] = end;
            link_to[end] = carried;
            carried = -1;
        }
    }
    int first = 0;
    while (arc[first] < 0) first++;
    int node = first, seen = 0;
    do {
        node = link_to[arc[node]];
        seen += 2;
    } while (node != first);
    return seen == ends;
}

/* Returns the number of lanes modulo 1000000007. */
int count_lanes(int r, int c, char grid[][10]) {
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            if (grid[i][j] == '*' && sign_at(r, c, grid, i, j) == '#') return 0;
    int limit = 1 << (2 * c + 2);
    where_is = (int*)malloc(limit * sizeof(int));
    for (int k = 0; k < limit; k++) where_is[k] = -1;
    Entry* layer = (Entry*)malloc(3000 * sizeof(Entry));
    following = (Entry*)malloc(3000 * sizeof(Entry));
    int states = 1;
    layer[0].state = 0;
    layer[0].ways = 1;
    for (int i = 0; i < r / 2; i++) {
        for (int k = 0; k < states; k++) layer[k].state <<= 2;
        for (int j = 0; j < c; j++) {
            char here = sign_at(r, c, grid, i, j);
            int a = 2 * j, b = 2 * j + 2;
            made = 0;
            for (int k = 0; k < states; k++) {
                int state = layer[k].state;
                long long ways = layer[k].ways;
                int left = state >> a & 3, up = state >> b & 3;
                int rest = state & ~(15 << a);
                if (here == '#') {
                    if (left == 0 && up == 0) put(state, ways);
                } else if (left == 0 && up == 0) {
                    if (here == '.') put(state, ways);
                    if (j < c - 1) put(state | 1 << a | 2 << b, ways);
                } else if (left == 0 || up == 0) {
                    int end = left + up;
                    put(rest | end << a, ways);
                    if (j < c - 1) put(rest | end << b, ways);
                } else if (left == 1 && up == 1) {
                    put(rest ^ 3 << (2 * partner_of(state, j + 1)), ways);
                } else if (left == 2 && up == 2) {
                    put(rest ^ 3 << (2 * partner_of(state, j)), ways);
                } else if (left == 2 && up == 1) {
                    put(rest, ways);
                }
            }
            for (int k = 0; k < made; k++) where_is[following[k].state] = -1;
            Entry* swap = layer;
            layer = following;
            following = swap;
            states = made;
        }
    }
    int odd = r % 2;
    char middle[10];
    if (odd)
        for (int j = 0; j < c; j++) middle[j] = sign_at(r, c, grid, r / 2, j);
    long long total = 0;
    for (int k = 0; k < states; k++) {
        if (layer[k].state != 0 && one_loop(layer[k].state, c, odd, middle)) total += layer[k].ways;
    }
    free(where_is);
    free(layer);
    free(following);
    return (int)(total % MOD);
}

int main(void) {
    static char grid[40][10];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%9s", grid[i]);
    printf("%d\n", count_lanes(r, c, grid));
    return 0;
}

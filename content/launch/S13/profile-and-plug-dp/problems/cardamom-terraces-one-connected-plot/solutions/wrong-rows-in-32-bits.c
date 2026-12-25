#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
#define DONE (1 << 20)
#define MOST 64

typedef struct { long long at[MOST][MOST]; } Matrix;

static Matrix rows[8], copy, product;
static long long ways[MOST], moved[MOST];
static int states, order[MOST], to[MOST][32];

/* copy = copy * b */
static void multiply(const Matrix* b) {
    for (int i = 0; i < states; i++)
        for (int j = 0; j < states; j++) {
            long long sum = 0;
            for (int k = 0; k < states; k++) sum = (sum + copy.at[i][k] * b->at[k][j]) % MOD;
            product.at[i][j] = sum;
        }
    copy = product;
}

/* ways = ways * b */
static void move_ways(const Matrix* b) {
    for (int j = 0; j < states; j++) {
        moved[j] = 0;
        for (int k = 0; k < states; k++) moved[j] = (moved[j] + ways[k] * b->at[k][j]) % MOD;
    }
    memcpy(ways, moved, sizeof ways);
}

static int largest(int state) {
    int most = 0;
    for (; state > 0; state >>= 3)
        if ((state & 7) > most) most = state & 7;
    return most;
}

static void join(int* all, int len, int a, int b) {
    if (!a || !b) return;
    for (int i = 0; i < len; i++)
        if (all[i] == b) all[i] = a;
}

/* The state (3 bits a column) after a row with the chosen cells in mask, or -1. Not started: 0. Finished: DONE. */
static int step_row(int state, int mask, int m) {
    if (state == DONE) return mask == 0 ? DONE : -1;
    if (mask == 0) return state == 0 ? 0 : largest(state) == 1 ? DONE : -1;
    int all[10], name[20] = {0}, used = 0, after = 0; /* all: the old row, then the new row */
    for (int j = 0; j < m; j++) {
        all[j] = state >> (3 * j) & 7;
        all[m + j] = mask >> j & 1 ? 10 + j : 0;
    }
    for (int j = 0; j < m; j++) {
        join(all, 2 * m, all[m + j], all[j]);
        if (j) join(all, 2 * m, all[m + j], all[m + j - 1]);
    }
    for (int j = 0; j < m; j++) {
        int x = all[m + j];
        if (x && !name[x]) name[x] = ++used;
        after |= name[x] << (3 * j);
    }
    for (int j = 0; j < m; j++)
        if (all[j] && !name[all[j]]) return -1;
    return after;
}

static int place(int state) {
    for (int s = 0; s < states; s++)
        if (order[s] == state) return s;
    order[states] = state;
    return states++;
}

/* Returns the number of plots modulo 10^9 + 7. */
int plot_count(long long n, int m, int p, char pattern[][8]) {
    states = 0;
    place(0);
    place(DONE);
    for (int s = 0; s < states; s++)
        for (int mask = 0; mask < 1 << m; mask++) {
            int after = step_row(order[s], mask, m);
            to[s][mask] = after < 0 ? -1 : place(after);
        }
    memset(rows, 0, sizeof rows);
    for (int r = 0; r < p; r++) {
        int unfree = 0;
        for (int j = 0; j < m; j++)
            if (pattern[r][j] == '#') unfree |= 1 << j;
        for (int s = 0; s < states; s++)
            for (int mask = 0; mask < 1 << m; mask++)
                if (!(mask & unfree) && to[s][mask] >= 0) rows[r].at[s][to[s][mask]]++;
    }
    copy = rows[0];
    for (int r = 1; r < p; r++) multiply(&rows[r]);
    memset(ways, 0, sizeof ways);
    ways[0] = 1;
    int copies = (int)(n / p);
    while (copies > 0) {
        if (copies & 1) move_ways(&copy);
        copies >>= 1;
        if (copies > 0) {
            Matrix same = copy;
            multiply(&same);
        }
    }
    for (int r = 0; r < n % p; r++) move_ways(&rows[r]);
    long long total = 0;
    for (int s = 1; s < states; s++)
        if (order[s] == DONE || largest(order[s]) == 1) total += ways[s];
    return (int)(total % MOD);
}

int main(void) {
    static char pattern[8][8];
    long long n;
    int m, p;
    if (scanf("%lld %d %d", &n, &m, &p) != 3) return 0;
    for (int r = 0; r < p; r++) scanf("%7s", pattern[r]);
    printf("%d\n", plot_count(n, m, p, pattern));
    return 0;
}

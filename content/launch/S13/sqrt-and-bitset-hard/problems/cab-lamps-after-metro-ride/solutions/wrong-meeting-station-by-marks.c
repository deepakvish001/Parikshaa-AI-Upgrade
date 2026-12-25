#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

static void flip(u64* bits, int t) {
    bits[t >> 6] ^= 1ULL << (t & 63);
}

/* types[i] and parents[i] belong to station i (index 0 is not used); an event is {1, x, t} or {2, u, v}.
   Writes one answer for each ride and returns how many. */
int lamps_lit(int n, int* types, const int* parents, int q, int (*events)[3], int* answers) {
    const int gap = 200;
    int words = (n >> 6) + 1;
    int* child = (int*)calloc(n + 1, sizeof(int));
    int* sibling = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* into = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* tall = (int*)calloc(n + 1, sizeof(int));
    int* mark = (int*)calloc(n + 1, sizeof(int));
    int* marked = (int*)calloc(n + 1, sizeof(int));
    u64** row = (u64**)calloc(n + 1, sizeof(u64*));
    u64* lamps = (u64*)calloc(words, sizeof(u64));
    for (int x = 2; x <= n; x++) {
        sibling[x] = child[parents[x]];
        child[parents[x]] = x;
    }
    int seen = 0, waiting = 0, marks = 0, done = 0;
    todo[waiting++] = 1;
    while (waiting > 0) {
        int x = todo[--waiting];
        into[x] = seen;
        order[seen++] = x;
        for (int y = child[x]; y != 0; y = sibling[y]) {
            depth[y] = depth[x] + 1;
            todo[waiting++] = y;
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int x = order[i], up = parents[x];
        size[x]++;
        if (x == 1 || tall[x] == gap) {
            mark[x] = x;
            tall[x] = -1;
        }
        size[up] += size[x];
        if (tall[x] + 1 > tall[up]) tall[up] = tall[x] + 1;
    }
    for (int i = 0; i < n; i++) {
        int x = order[i];
        if (!mark[x]) {
            mark[x] = mark[parents[x]];
            continue;
        }
        marked[marks++] = x;
        row[x] = (u64*)calloc(words, sizeof(u64));
        int y = x;
        while (y != 0 && (y == x || mark[y] != y)) {
            flip(row[x], types[y]);
            y = parents[y];
        }
        if (y != 0) {
            for (int j = 0; j < words; j++) row[x][j] ^= row[y][j];
        }
    }
    for (int j = 0; j < q; j++) {
        int x = events[j][1], y = events[j][2];
        if (events[j][0] == 1) {
            for (int i = 0; i < marks; i++) {
                int s = marked[i];
                if (into[s] >= into[x] && into[s] < into[x] + size[x]) {
                    flip(row[s], types[x]);
                    flip(row[s], y);
                }
            }
            types[x] = y;
            continue;
        }
        const u64 *first = row[mark[x]], *second = row[mark[y]];
        for (int i = 0; i < words; i++) lamps[i] = first[i] ^ second[i];
        for (int end = 1; end <= 2; end++) {
            int s = events[j][end];
            while (s != mark[s]) {
                flip(lamps, types[s]);
                s = parents[s];
            }
        }
        int u = x, v = y;
        while (mark[u] != mark[v]) {
            if (depth[u] >= depth[v]) u = parents[mark[u]] ? parents[mark[u]] : 1;
            else v = parents[mark[v]] ? parents[mark[v]] : 1;
        }
        while (u != v) {
            if (depth[u] >= depth[v]) u = parents[u];
            else v = parents[v];
        }
        flip(lamps, types[u]);
        int lit = 0;
        for (int i = 0; i < words; i++) lit += __builtin_popcountll(lamps[i]);
        answers[done++] = lit;
    }
    for (int i = 0; i < marks; i++) free(row[marked[i]]);
    free(child); free(sibling); free(order); free(todo); free(depth); free(into);
    free(size); free(tall); free(mark); free(marked); free(row); free(lamps);
    return done;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* types = (int*)calloc(n + 1, sizeof(int));
    int* parents = (int*)calloc(n + 1, sizeof(int));
    for (int x = 1; x <= n; x++) scanf("%d", &types[x]);
    for (int x = 2; x <= n; x++) scanf("%d", &parents[x]);
    int (*events)[3] = malloc((size_t)q * sizeof(*events));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
    int* answers = (int*)malloc(q * sizeof(int));
    int done = lamps_lit(n, types, parents, q, events, answers);
    for (int i = 0; i < done; i++) printf("%d\n", answers[i]);
    free(types); free(parents); free(events); free(answers);
    return 0;
}

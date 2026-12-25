#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long v[16]; } Block;

static Block column_block(const int* c) {
    int p = c[0], s = c[1], w = c[2], g = c[3], h = c[4];
    long long cost[4];
    for (int a = 0; a < 4; a++) {
        int x = a & 1, y = a >> 1;
        cost[a] = x == 0 ? (p > 0 ? p : 0) : (p < 0 ? -p : 0);
        cost[a] += y == 0 ? (s > 0 ? s : 0) : (s < 0 ? -s : 0);
        if (x != y) cost[a] += w;
    }
    long long ring[4] = {0, g, h, g + h};
    Block out;
    for (int a = 0; a < 4; a++)
        for (int b = 0; b < 4; b++) out.v[a * 4 + b] = cost[a] + ring[a ^ b];
    return out;
}

static void join_blocks(const Block* a, const Block* b, Block* out) {
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++) {
            long long best = a->v[i * 4] + b->v[j];
            for (int m = 1; m < 4; m++) {
                long long t = a->v[i * 4 + m] + b->v[m * 4 + j];
                if (t < best) best = t;
            }
            out->v[i * 4 + j] = best;
        }
}
/* columns[i] = {p, s, w, g, h}; changes[j] = {i, p, s, w, g, h}. Write one answer per change. */
void best_deliveries(int n, int (*columns)[5], int q, int (*changes)[6], long long* answers) {
    int size = 1;
    while (size < n) size *= 2;
    Block* tree = malloc(2 * size * sizeof(Block));
    for (int i = n; i < size; i++)
        for (int a = 0; a < 16; a++) tree[size + i].v[a] = a % 5 == 0 ? 0 : 1000000000000000LL;
    for (int i = 0; i < n; i++) tree[size + i] = column_block(columns[i]);
    for (int node = size - 1; node > 0; node--) join_blocks(&tree[2 * node], &tree[2 * node + 1], &tree[node]);
    for (int j = 0; j < q; j++) {
        int node = size + changes[j][0] - 1;
        tree[node] = column_block(changes[j] + 1);
        for (node /= 2; node > 0; node /= 2) join_blocks(&tree[2 * node], &tree[2 * node + 1], &tree[node]);
        long long best = tree[1].v[0];
        for (int a = 5; a < 16; a += 5)
            if (tree[1].v[a] < best) best = tree[1].v[a];
        answers[j] = best;
    }
    free(tree);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int (*columns)[5] = malloc(n * sizeof *columns);
    int (*changes)[6] = malloc(q * sizeof *changes);
    for (int i = 0; i < n; i++)
        for (int k = 0; k < 5; k++) scanf("%d", &columns[i][k]);
    for (int i = 0; i < q; i++)
        for (int k = 0; k < 6; k++) scanf("%d", &changes[i][k]);
    long long* answers = malloc(q * sizeof(long long));
    best_deliveries(n, columns, q, changes, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}

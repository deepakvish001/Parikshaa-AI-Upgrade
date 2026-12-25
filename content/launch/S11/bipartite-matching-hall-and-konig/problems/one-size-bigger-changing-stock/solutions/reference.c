#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long add, low, high, lost, edge; } Block;

static long long within(long long v, long long lo, long long hi) { return v < lo ? lo : v > hi ? hi : v; }
static long long smaller(long long x, long long y) { return x < y ? x : y; }

static Block leaf_block(long long people, long long stock) {
    Block r = {people - stock, 0, people, people > stock ? people - stock : 0, stock > people ? stock - people : 0};
    return r;
}

static Block join_blocks(Block a, Block b) {
    long long mid = within(a.add, a.low, a.high);
    long long start = smaller(mid, b.edge), top = smaller(a.high, b.edge);
    Block r = {a.add + b.add, within(a.low + b.add, b.low, b.high), within(a.high + b.add, b.low, b.high),
               a.lost + b.lost - start, a.edge + top - start};
    return r;
}
/* Change i sets size ss[i] to xs[i] actors and ys[i] costumes. Fill out[0..q-1]. */
void left_undressed(int n, const long long* p, const long long* c, int q, const int* ss, const long long* xs, const long long* ys, long long* out) {
    int half = 1;
    while (half < n) half *= 2;
    Block* tree = (Block*)calloc(2 * half, sizeof(Block));
    for (int i = 0; i < n; i++) tree[half + i] = leaf_block(p[i], c[i]);
    for (int i = half - 1; i > 0; i--) tree[i] = join_blocks(tree[2 * i], tree[2 * i + 1]);
    for (int k = 0; k < q; k++) {
        int i = half + ss[k] - 1;
        tree[i] = leaf_block(xs[k], ys[k]);
        for (i /= 2; i > 0; i /= 2) tree[i] = join_blocks(tree[2 * i], tree[2 * i + 1]);
        out[k] = tree[1].lost;
    }
    free(tree);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static long long p[50005], c[50005], xs[50005], ys[50005], out[50005];
    static int ss[50005];
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    for (int i = 0; i < q; i++) scanf("%d %lld %lld", &ss[i], &xs[i], &ys[i]);
    left_undressed(n, p, c, q, ss, xs, ys, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}

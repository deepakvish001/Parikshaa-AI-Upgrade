#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long exact;
    int total;
    int pre[20], suf[20];
} Block;

static Block tree[70000];

static Block leaf_block(int x, int m) {
    Block b;
    memset(&b, 0, sizeof b);
    b.total = x % m;
    b.exact = b.total == 0;
    b.pre[b.total] = b.suf[b.total] = 1;
    return b;
}

static void join(const Block* f, const Block* g, Block* out, int m) {
    Block c;
    memset(&c, 0, sizeof c);
    c.total = (f->total + g->total) % m;
    c.exact = f->exact + g->exact;
    for (int r = 0; r < m; r++) {
        c.exact += (long long)f->suf[r] * g->pre[(m - r) % m];
        c.pre[r] = f->pre[r] + g->pre[(r - f->total + m) % m];
        c.suf[r] = g->suf[r] + f->suf[(r - g->total + m) % m];
    }
    *out = c;
}
/* events: q rows of {type, a, b}. Writes the type 2 answers into out and returns how many. */
int coupon_stretches(int n, int m, const int* units, int q, const int* events, long long* out) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    memset(tree, 0, sizeof(Block) * 2 * size);
    for (int i = 0; i < n; i++) tree[size + i] = leaf_block(units[i], m);
    for (int v = size - 1; v > 0; v--) join(&tree[2 * v], &tree[2 * v + 1], &tree[v], m);
    for (int t = 0; t < q; t++) {
        const int* e = events + 3 * t;
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            tree[v] = leaf_block(e[2], m);
            for (v /= 2; v > 0; v /= 2) join(&tree[2 * v], &tree[2 * v + 1], &tree[v], m);
            continue;
        }
        int left[64], right[64], a = 0, b = 0;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left[a++] = lo++;
            if (hi & 1) right[b++] = --hi;
        }
        while (b > 0) left[a++] = right[--b];
        Block acc;
        memset(&acc, 0, sizeof acc);
        for (int k = 0; k < a; k++) join(&acc, &tree[left[k]], &acc, m);
        out[count++] = acc.exact;
    }
    return count;
}

int main(void) {
    int n, q, m;
    if (scanf("%d %d %d", &n, &q, &m) != 3) return 0;
    int* units = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &units[i]);
    int* events = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &events[i]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int count = coupon_stretches(n, m, units, q, events, out);
    for (int i = 0; i < count; i++) printf("%lld\n", out[i]);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long shift, lo, hi, empty, full;
} Block;

static long long cap;
static Block tree[1 << 17];

static long long max_of(long long a, long long b) { return a > b ? a : b; }
static long long min_of(long long a, long long b) { return a < b ? a : b; }

static long long level_after(const Block* t, long long x) { return min_of(t->hi, max_of(t->lo, x + t->shift)); }

static long long spill_from(const Block* t, long long x) { return t->empty + max_of(0, x - (cap - (t->full - t->empty))); }

static Block leaf(long long v) {
    Block t = {v, min_of(cap, max_of(0, v)), min_of(cap, max_of(0, cap + v)), max_of(0, v - cap), max_of(0, v)};
    return t;
}

static Block join_blocks(const Block* a, const Block* b) {
    Block t = {a->shift + b->shift, level_after(b, a->lo), level_after(b, a->hi),
               spill_from(a, 0) + spill_from(b, level_after(a, 0)), spill_from(a, cap) + spill_from(b, level_after(a, cap))};
    return t;
}

/* ops[k] = {1, i, v, 0} or {2, l, r, x}. Fill level and spilled for each kind 2 and return how many. */
int tank_log(long long C, int n, const int* d, int q, const int (*ops)[4], long long* level, long long* spilled) {
    cap = C;
    int size = 1, count = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) tree[size + i] = leaf(i < n ? d[i] : 0);
    for (int node = size - 1; node > 0; node--) tree[node] = join_blocks(&tree[2 * node], &tree[2 * node + 1]);
    for (int k = 0; k < q; k++) {
        if (ops[k][0] == 1) {
            int node = size + ops[k][1] - 1;
            tree[node] = leaf(ops[k][2]);
            for (node /= 2; node > 0; node /= 2) tree[node] = join_blocks(&tree[2 * node], &tree[2 * node + 1]);
            continue;
        }
        int left[64], right[64], nl = 0, nr = 0;
        for (int a = size + ops[k][1] - 1, b = size + ops[k][2]; a < b; a /= 2, b /= 2) {
            if (a & 1) left[nl++] = a++;
            if (b & 1) right[nr++] = --b;
        }
        while (nr > 0) left[nl++] = right[--nr];
        long long x = ops[k][3], total = 0;
        for (int j = 0; j < nl; j++) {
            total += spill_from(&tree[left[j]], x);
            x = level_after(&tree[left[j]], x);
        }
        level[count] = x;
        spilled[count] = total;
        count++;
    }
    return count;
}

int main(void) {
    static int d[50005], ops[20005][4];
    static long long level[20005], spilled[20005];
    int n, q;
    long long C;
    if (scanf("%d %d %lld", &n, &q, &C) != 3) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &d[i]) != 1) return 0;
    for (int k = 0; k < q; k++) {
        if (scanf("%d %d %d", &ops[k][0], &ops[k][1], &ops[k][2]) != 3) return 0;
        if (ops[k][0] == 2 && scanf("%d", &ops[k][3]) != 1) return 0;
    }
    int count = tank_log(C, n, d, q, (const int(*)[4])ops, level, spilled);
    for (int i = 0; i < count; i++) printf("%lld %lld\n", level[i], spilled[i]);
    return 0;
}

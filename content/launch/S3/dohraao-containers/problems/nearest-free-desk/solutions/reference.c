#include <stdio.h>
#include <stdlib.h>

/* C has no sorted set. isFree[d] marks the free desks, and a Fenwick tree over it counts the
   free desks up to any desk. kth(r) walks down the tree to the r-th free desk. The free desk
   just below x and the one just above x come from 1 count and 2 walks, each O(log n). */
#define MAXN 100000
static int tree[MAXN + 1];
static char isFree[MAXN + 1];
static int n, LOG;

static void add(int i, int d) {
    for (; i <= n; i += i & -i) tree[i] += d;
}

static int prefix(int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
}

static int kth(int r) {
    int at = 0;
    for (int step = LOG; step > 0; step >>= 1)
        if (at + step <= n && tree[at + step] < r) {
            at += step;
            r -= tree[at];
        }
    return at + 1;
}

int main(void) {
    int q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static char sheet[MAXN + 2];
    if (scanf("%100001s", sheet) != 1) return 0;
    int total = 0;
    for (int d = 1; d <= n; d++) {
        isFree[d] = sheet[d - 1] == '.';
        total += isFree[d];
        tree[d] += isFree[d];
        if (d + (d & -d) <= n) tree[d + (d & -d)] += tree[d];
    }
    LOG = 1;
    while (LOG * 2 <= n) LOG *= 2;
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    char op[8];
    for (int k = 0; k < q; k++) {
        int x;
        if (scanf("%7s %d", op, &x) != 2) return 0;
        if (op[0] == 't') {
            if (isFree[x]) { isFree[x] = 0; add(x, -1); total--; }
        } else if (op[0] == 'f') {
            if (!isFree[x]) { isFree[x] = 1; add(x, 1); total++; }
        } else if (total == 0) {
            len += sprintf(out + len, "NONE\n");
        } else {
            int best;
            if (isFree[x]) {
                best = x;
            } else {
                int c = prefix(x);
                int lo = c > 0 ? kth(c) : 0, hi = c < total ? kth(c + 1) : 0;
                best = (hi == 0 || (lo > 0 && x - lo <= hi - x)) ? lo : hi;
            }
            len += sprintf(out + len, "%d\n", best);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}

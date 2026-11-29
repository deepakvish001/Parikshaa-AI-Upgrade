#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no sorted map. Read every line first, sort the different prices once, and keep the
   number of tickets per price in an array plus a Fenwick tree over the sorted prices. The
   smallest price > x is the (t + 1)-th ticket in sorted order, where t counts tickets <= x. */
#define MAXQ 60000
static int kind[MAXQ], val[MAXQ], keys[MAXQ], cnt[MAXQ], tree[MAXQ + 1];
static int D, LOG;

static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

/* number of different prices <= x */
static int upto(int x) {
    int lo = 0, hi = D;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void bump(int i, int d) {
    for (i++; i <= D; i += i & -i) tree[i] += d;
}

static int prefix(int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
}

/* index of the price that holds the r-th ticket in sorted order (r >= 1) */
static int kth(int r) {
    int at = 0;
    for (int step = LOG; step > 0; step >>= 1)
        if (at + step <= D && tree[at + step] < r) {
            at += step;
            r -= tree[at];
        }
    return at;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char op[20];
    for (int k = 0; k < q; k++) {
        if (scanf("%19s %d", op, &val[k]) != 2) return 0;
        kind[k] = op[0] == 'a' ? 0 : op[0] == 'c' ? 2 : op[1] == 'e' ? 1 : 3;
        keys[k] = val[k];
    }
    qsort(keys, q, sizeof(int), asc);
    for (int k = 0; k < q; k++)
        if (D == 0 || keys[D - 1] != keys[k]) keys[D++] = keys[k];
    LOG = 1;
    while (LOG * 2 <= D) LOG *= 2;
    int total = 0;
    char *out = malloc((size_t)q * 9 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) {
        int x = val[k];
        int id = upto(x) - 1; /* x itself is one of the keys */
        if (kind[k] == 0) {
            cnt[id]++;
            bump(id, 1);
            total++;
        } else if (kind[k] == 1) {
            if (cnt[id] == 0) {
                len += sprintf(out + len, "NO\n");
            } else {
                cnt[id]--;
                bump(id, -1);
                total--;
                len += sprintf(out + len, "YES\n");
            }
        } else if (kind[k] == 2) {
            len += sprintf(out + len, "%d\n", cnt[id]);
        } else {
            int t = prefix(id + 1);
            if (t == total) len += sprintf(out + len, "NONE\n");
            else len += sprintf(out + len, "%d\n", keys[kth(t + 1)]);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}

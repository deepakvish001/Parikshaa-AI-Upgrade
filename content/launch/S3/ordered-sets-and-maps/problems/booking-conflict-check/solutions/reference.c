#include <stdio.h>
#include <stdlib.h>

/* C has no sorted map. Read every request first and sort the different start times once. A
   Fenwick tree over them marks the starts of accepted bookings, and end_at[] keeps each one's
   end. If t accepted bookings start before l, the t-th is the one just before l and the
   (t + 1)-th is the first one starting at or after l. */
#define MAXN 40000
static int L[MAXN], R[MAXN], keys[MAXN], end_at[MAXN], tree[MAXN + 1];
static int D, LOG;

static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

/* number of different start times < x */
static int below(int x) {
    int lo = 0, hi = D;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void bump(int i) {
    for (i++; i <= D; i += i & -i) tree[i]++;
}

static int prefix(int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
}

/* index of the r-th accepted start in sorted order (r >= 1) */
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
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int j = 0; j < n; j++) {
        if (scanf("%d %d", &L[j], &R[j]) != 2) return 0;
        keys[j] = L[j];
    }
    qsort(keys, n, sizeof(int), asc);
    for (int j = 0; j < n; j++)
        if (D == 0 || keys[D - 1] != keys[j]) keys[D++] = keys[j];
    LOG = 1;
    while (LOG * 2 <= D) LOG *= 2;
    int total = 0;
    char *out = malloc((size_t)n * 7 + 1);
    size_t len = 0;
    for (int j = 0; j < n; j++) {
        int l = L[j], r = R[j];
        int id = below(l); /* l itself is one of the keys */
        int t = prefix(id);
        int clash = 0;
        if (t < total && keys[kth(t + 1)] < r) clash = 1;
        if (t > 0 && end_at[kth(t)] > l) clash = 1;
        if (clash) {
            len += sprintf(out + len, "REJECT\n");
        } else {
            end_at[id] = r;
            bump(id);
            total++;
            len += sprintf(out + len, "ACCEPT\n");
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no multiset. Read every line first and sort the different values once. A Fenwick tree
   counts how many copies of each sorted value are in the book; the lower median is the
   ((k + 1) / 2)-th value in sorted order, found by walking down the tree. O(q log q). */
#define MAXQ 100000
static int kind[MAXQ], val[MAXQ], keys[MAXQ], tree[MAXQ + 1];
static int D, LOG;

static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

static int index_of(int x) {
    int lo = 0, hi = D - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void bump(int i, int d) {
    for (i++; i <= D; i += i & -i) tree[i] += d;
}

/* index of the value that holds the r-th copy in sorted order (r >= 1) */
static int kth(int r) {
    int at = 0;
    for (int step = LOG; step > 0; step >>= 1)
        if (at + step <= D && tree[at + step] < r) {
            at += step;
            r -= tree[at];
        }
    return at;
}

static char buf[1 << 21];
static size_t len, pos;

/* skip spaces; return the first letter of the next word and skip the word */
static int next_word(void) {
    while (pos < len && (buf[pos] == ' ' || buf[pos] == '\n' || buf[pos] == '\r')) pos++;
    int c = buf[pos];
    while (pos < len && buf[pos] != ' ' && buf[pos] != '\n' && buf[pos] != '\r') pos++;
    return c;
}

static int next_int(void) {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int neg = 0;
    if (buf[pos] == '-') {
        neg = 1;
        pos++;
    }
    long long v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return (int)(neg ? -v : v);
}

int main(void) {
    len = fread(buf, 1, sizeof(buf), stdin);
    int q = next_int();
    int m = 0;
    for (int k = 0; k < q; k++) {
        int c = next_word();
        kind[k] = c == 'a' ? 0 : c == 'r' ? 1 : 2;
        if (kind[k] != 2) {
            val[k] = next_int();
            keys[m++] = val[k];
        }
    }
    qsort(keys, m, sizeof(int), asc);
    for (int k = 0; k < m; k++)
        if (D == 0 || keys[D - 1] != keys[k]) keys[D++] = keys[k];
    LOG = 1;
    while (LOG * 2 <= D) LOG *= 2;
    char *out = malloc((size_t)q * 13 + 16), *w = out;
    int size = 0;
    for (int k = 0; k < q; k++) {
        if (kind[k] == 0) {
            bump(index_of(val[k]), 1);
            size++;
        } else if (kind[k] == 1) {
            bump(index_of(val[k]), -1);
            size--;
        } else if (size == 0) {
            w += sprintf(w, "EMPTY\n");
        } else {
            w += sprintf(w, "%d\n", keys[kth((size + 1) / 2)]);
        }
    }
    fwrite(out, 1, (size_t)(w - out), stdout);
    free(out);
    return 0;
}

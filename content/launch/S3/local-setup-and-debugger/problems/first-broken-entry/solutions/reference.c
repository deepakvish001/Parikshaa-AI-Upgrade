#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no map, so we read the whole ledger first, sort the different account numbers, and
   give each one an index found by binary search. Then is_open[] and bal[] are plain arrays.
   Rules are checked BEFORE anything changes; balances reach 10^14, so they are long long. */
#define MAXN 100000
static char op[MAXN];
static int X[MAXN], Y[MAXN];
static long long V[MAXN];
static int ids[2 * MAXN], open_[2 * MAXN];
static long long bal[2 * MAXN];
static int m;
static char *buf;
static size_t pos, len;

static long long next_num(void) {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return v;
}

static char next_op(void) {
    while (pos < len && (buf[pos] < 'A' || buf[pos] > 'Z')) pos++;
    return buf[pos++];
}

static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

static int idx(int a) {
    int lo = 0, hi = m - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (ids[mid] < a) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    size_t cap = 1 << 16;
    buf = malloc(cap);
    size_t got;
    while ((got = fread(buf + len, 1, cap - len, stdin)) > 0) {
        len += got;
        if (len == cap) buf = realloc(buf, cap *= 2);
    }
    int n = (int)next_num(), cnt = 0;
    for (int i = 0; i < n; i++) {
        op[i] = next_op();
        X[i] = (int)next_num();
        ids[cnt++] = X[i];
        if (op[i] == 'T') {
            Y[i] = (int)next_num();
            ids[cnt++] = Y[i];
        }
        if (op[i] != 'O') V[i] = next_num();
    }
    qsort(ids, cnt, sizeof(int), asc);
    for (int i = 0; i < cnt; i++)
        if (m == 0 || ids[m - 1] != ids[i]) ids[m++] = ids[i];
    int first = 0;
    for (int i = 0; i < n; i++) {
        int x = idx(X[i]), y = op[i] == 'T' ? idx(Y[i]) : -1, ok;
        long long v = V[i];
        if (op[i] == 'O') ok = !open_[x];
        else if (op[i] == 'D') ok = open_[x];
        else if (op[i] == 'W') ok = open_[x] && bal[x] >= v;
        else ok = open_[x] && open_[y] && x != y && bal[x] >= v;
        if (!ok) {
            if (first == 0) first = i + 1;
            continue;
        }
        if (op[i] == 'O') open_[x] = 1;
        else if (op[i] == 'D') bal[x] += v;
        else if (op[i] == 'W') bal[x] -= v;
        else {
            bal[x] -= v;
            bal[y] += v;
        }
    }
    int c = 0;
    for (int i = 0; i < m; i++) c += open_[i];
    char *out = malloc((size_t)c * 32 + 64);
    size_t olen = 0;
    if (first == 0) olen += sprintf(out + olen, "ALL OK\n");
    else olen += sprintf(out + olen, "BROKEN %d\n", first);
    olen += sprintf(out + olen, "%d\n", c);
    for (int i = 0; i < m; i++)
        if (open_[i]) olen += sprintf(out + olen, "%d %lld\n", ids[i], bal[i]);
    fwrite(out, 1, olen, stdout);
    return 0;
}

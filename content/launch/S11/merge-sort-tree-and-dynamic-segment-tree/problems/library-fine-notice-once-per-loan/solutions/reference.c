#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define GONE 3000000000000000000LL
static int sz;
static long long low[1 << 17], lazyd[1 << 17];

static long long smaller(long long a, long long b) { return a < b ? a : b; }

static void push_down(int v) {
    if (!lazyd[v]) return;
    for (int c = 2 * v; c <= 2 * v + 1; c++) {
        low[c] -= lazyd[v];
        lazyd[c] += lazyd[v];
    }
    lazyd[v] = 0;
}

static int sweep(int v) {
    if (low[v] > 0) return 0;
    if (v >= sz) {
        low[v] = GONE;
        return 1;
    }
    push_down(v);
    int found = sweep(2 * v);
    found += sweep(2 * v + 1);
    low[v] = smaller(low[2 * v], low[2 * v + 1]);
    return found;
}

static int take_days(int v, int lo, int hi, int l, int r, int d) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) {
        low[v] -= d;
        lazyd[v] += d;
        return sweep(v);
    }
    push_down(v);
    int mid = (lo + hi) / 2;
    int found = take_days(2 * v, lo, mid, l, r, d);
    found += take_days(2 * v + 1, mid + 1, hi, l, r, d);
    low[v] = smaller(low[2 * v], low[2 * v + 1]);
    return found;
}

static void issue_again(int i, int d) {
    int v = sz + i - 1;
    int top = 0;
    while ((1 << top) < sz) top++;
    for (int shift = top; shift > 0; shift--) push_down(v >> shift);
    low[v] = d;
    for (v /= 2; v; v /= 2) low[v] = smaller(low[2 * v], low[2 * v + 1]);
}

/* events[k] is {1, l, r, d} or {2, i, d, 0}. Writes the count of every type 1 event into out, returns how many. */
int overdue_notices(int n, const int* days, int q, int (*events)[4], int* out) {
    sz = 1;
    while (sz < n) sz *= 2;
    for (int v = 0; v < 2 * sz; v++) low[v] = GONE, lazyd[v] = 0;
    for (int i = 0; i < n; i++) low[sz + i] = days[i];
    for (int v = sz - 1; v > 0; v--) low[v] = smaller(low[2 * v], low[2 * v + 1]);
    int m = 0;
    for (int k = 0; k < q; k++) {
        int* e = events[k];
        if (e[0] == 1) out[m++] = take_days(1, 1, sz, e[1], e[2], e[3]);
        else issue_again(e[1], e[2]);
    }
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* days = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &days[i]);
    int (*events)[4] = malloc(q * sizeof *events);
    for (int k = 0; k < q; k++) {
        scanf("%d %d %d", &events[k][0], &events[k][1], &events[k][2]);
        events[k][3] = 0;
        if (events[k][0] == 1) scanf("%d", &events[k][3]);
    }
    int* out = malloc(q * sizeof(int));
    int m = overdue_notices(n, days, q, events, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}

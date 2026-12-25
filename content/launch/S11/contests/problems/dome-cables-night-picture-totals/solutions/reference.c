#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up_[30005], size_[30005], undo_[30005], top_;
static long long tag_[30005], seen_[30005];
static int head_[1 << 18], nxt_[4000000], ea_[4000000], eb_[4000000], used_;
typedef struct { int a, b, at; } Ev;
static int cmp_ev(const void* p, const void* q) {
    const Ev* x = (const Ev*)p;
    const Ev* y = (const Ev*)q;
    if (x->a != y->a) return x->a - y->a;
    if (x->b != y->b) return x->b - y->b;
    return x->at - y->at;
}
static int root_(int x) {
    while (up_[x] != x) x = up_[x];
    return x;
}
static void put_(int node, int a, int b) {
    used_++;
    ea_[used_] = a;
    eb_[used_] = b;
    nxt_[used_] = head_[node];
    head_[node] = used_;
}
static void cover_(int m, int lo, int hi, int a, int b) {
    for (lo += m, hi += m; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) put_(lo++, a, b);
        if (hi & 1) put_(--hi, a, b);
    }
}
static void solve_(int node, int lo, int hi, int q, const int* ev) {
    if (lo >= q) return;
    int mark = top_;
    for (int e = head_[node]; e; e = nxt_[e]) {
        int x = root_(ea_[e]), y = root_(eb_[e]);
        if (x == y) continue;
        if (size_[x] < size_[y]) { int k = x; x = y; y = k; }
        up_[y] = x;
        size_[x] += size_[y];
        seen_[y] = tag_[x];
        undo_[top_++] = y;
    }
    if (hi - lo == 1) {
        if (ev[3 * lo] == 3) tag_[root_(ev[3 * lo + 1])] += ev[3 * lo + 2];
    } else {
        int mid = (lo + hi) / 2;
        solve_(2 * node, lo, mid, q, ev);
        solve_(2 * node + 1, mid, hi, q, ev);
    }
    while (top_ > mark) {
        int y = undo_[--top_];
        int x = up_[y];
        tag_[y] += tag_[x] - seen_[y];
        size_[x] -= size_[y];
        up_[y] = y;
    }
}
/* events has 3 * q numbers kind, a, b. Writes n totals into out. */
void received_totals(int n, int q, const int* events, long long* out) {
    int m = 1, k = 0;
    while (m < q) m *= 2;
    Ev* list = (Ev*)malloc(q * sizeof(Ev));
    for (int i = 0; i < q; i++) {
        if (events[3 * i] == 3) continue;
        int a = events[3 * i + 1], b = events[3 * i + 2];
        list[k].a = a < b ? a : b;
        list[k].b = a < b ? b : a;
        list[k].at = i;
        k++;
    }
    qsort(list, k, sizeof(Ev), cmp_ev);
    for (int i = 0; i < k; i++) {
        /* in one pair the events alternate: laid, removed, laid, ... */
        if (events[3 * list[i].at] != 1) continue;
        int end = q;
        if (i + 1 < k && list[i + 1].a == list[i].a && list[i + 1].b == list[i].b) end = list[i + 1].at;
        cover_(m, list[i].at, end, list[i].a, list[i].b);
    }
    for (int i = 1; i <= n; i++) { up_[i] = i; size_[i] = 1; }
    solve_(1, 0, m, q, events);
    for (int i = 0; i < n; i++) out[i] = tag_[i + 1];
    free(list);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* events = (int*)malloc(3 * q * sizeof(int));
    long long* out = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &events[i]);
    received_totals(n, q, events, out);
    for (int i = 0; i < n; i++) printf("%lld%c", out[i], i + 1 < n ? ' ' : '\n');
    free(events);
    free(out);
    return 0;
}

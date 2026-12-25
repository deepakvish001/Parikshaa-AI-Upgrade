#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long m1, m2, mt, d, e; int s, u, waiting; } Node;
static Node T[120005];

static long long bigger(long long x, long long y) { return x > y ? x : y; }

static void apply_(int node, int gs, long long gd, int gu, long long ge) {
    Node* v = &T[node];
    long long old[2] = {v->m1, v->m2};
    long long total = gs != gu ? v->mt : 2 * old[gs];
    v->m1 = old[gs] + gd;
    v->m2 = old[gu] + ge;
    v->mt = total + gd + ge;
    int src[2] = {0, 1};
    long long add[2] = {0, 0};
    if (v->waiting) {
        src[0] = v->s, src[1] = v->u;
        add[0] = v->d, add[1] = v->e;
    }
    v->s = src[gs];
    v->d = add[gs] + gd;
    v->u = src[gu];
    v->e = add[gu] + ge;
    v->waiting = 1;
}

static void push_(int node) {
    Node* v = &T[node];
    if (!v->waiting) return;
    apply_(2 * node, v->s, v->d, v->u, v->e);
    apply_(2 * node + 1, v->s, v->d, v->u, v->e);
    v->waiting = 0;
}

static void pull_(int node) {
    T[node].m1 = bigger(T[2 * node].m1, T[2 * node + 1].m1);
    T[node].m2 = bigger(T[2 * node].m2, T[2 * node + 1].m2);
    T[node].mt = bigger(T[2 * node].mt, T[2 * node + 1].mt);
}

static void build_(int node, int lo, int hi, const int* a, const int* b) {
    if (lo == hi) {
        T[node].m1 = a[lo];
        T[node].m2 = b[lo];
        T[node].mt = (long long)a[lo] + b[lo];
        return;
    }
    int mid = (lo + hi) / 2;
    build_(2 * node, lo, mid, a, b);
    build_(2 * node + 1, mid + 1, hi, a, b);
    pull_(node);
}

static void update_(int node, int lo, int hi, int l, int r, int gs, long long gd, int gu, long long ge) {
    if (l <= lo && hi <= r) { apply_(node, gs, gd, gu, ge); return; }
    push_(node);
    int mid = (lo + hi) / 2;
    if (l <= mid) update_(2 * node, lo, mid, l, r, gs, gd, gu, ge);
    if (r > mid) update_(2 * node + 1, mid + 1, hi, l, r, gs, gd, gu, ge);
    pull_(node);
}

static void query_(int node, int lo, int hi, int l, int r, long long* best) {
    if (l <= lo && hi <= r) {
        best[0] = bigger(best[0], T[node].m1);
        best[1] = bigger(best[1], T[node].m2);
        best[2] = bigger(best[2], T[node].mt);
        return;
    }
    push_(node);
    int mid = (lo + hi) / 2;
    if (l <= mid) query_(2 * node, lo, mid, l, r, best);
    if (r > mid) query_(2 * node + 1, mid + 1, hi, l, r, best);
}

/* ops[i] is {kind, c, l, r, x}. Writes the triples of type 4 to out and returns their number. */
int worst_loading(int n, const int* a, const int* b, int q, int (*ops)[5], long long (*out)[3]) {
    build_(1, 0, n - 1, a, b);
    int k = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[i][0], c = ops[i][1], l = ops[i][2] - 1, r = ops[i][3] - 1, x = ops[i][4];
        if (kind == 4) {
            out[k][0] = out[k][1] = out[k][2] = -(1LL << 62);
            query_(1, 0, n - 1, l, r, out[k]);
            k++;
            continue;
        }
        int gs = 0, gu = 1;
        long long gd = 0, ge = 0;
        if (kind == 1 && c == 1) gd = x;
        else if (kind == 1) ge = x;
        else if (kind == 2) gs = 1, gu = 0;
        else if (c == 1) gs = 1;
        else gu = 0;
        update_(1, 0, n - 1, l, r, gs, gd, gu, ge);
    }
    return k;
}

int main(void) {
    static int a[30005], b[30005], ops[30005][5];
    static long long out[30005][3];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        if (ops[i][0] == 1 || ops[i][0] == 3) scanf("%d", &ops[i][1]);
        scanf("%d %d", &ops[i][2], &ops[i][3]);
        if (ops[i][0] == 1) scanf("%d", &ops[i][4]);
    }
    int k = worst_loading(n, a, b, q, ops, out);
    for (int i = 0; i < k; i++) printf("%lld %lld %lld\n", out[i][0], out[i][1], out[i][2]);
    return 0;
}

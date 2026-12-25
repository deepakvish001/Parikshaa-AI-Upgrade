#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long base, load, k, a, b, m, s; } Node;
static Node T[120005];

static void apply_(int node, int size, long long k, long long a, long long b, long long m, long long s) {
    Node* v = &T[node];
    v->base = k * v->base + a * v->load + b * size;
    v->load = m * v->load + s * size;
    long long a0 = v->a, b0 = v->b, m0 = v->m, s0 = v->s;
    v->k = k * v->k;
    v->a = k * a0 + a * m0;
    v->b = k * b0 + a * s0 + b;
    v->m = m * m0;
    v->s = m * s0 + s;
}

static void push_(int node, int lo, int mid, int hi) {
    Node* v = &T[node];
    apply_(2 * node, mid - lo + 1, v->k, v->a, v->b, v->m, v->s);
    apply_(2 * node + 1, hi - mid, v->k, v->a, v->b, v->m, v->s);
    v->k = 1, v->a = 0, v->b = 0, v->m = 1, v->s = 0;
}

static void pull_(int node) {
    T[node].base = T[2 * node].base + T[2 * node + 1].base;
    T[node].load = T[2 * node].load + T[2 * node + 1].load;
}

static void build_(int node, int lo, int hi, const int* p) {
    T[node].k = 1, T[node].m = 1;
    if (lo == hi) { T[node].load = p[lo]; return; }
    int mid = (lo + hi) / 2;
    build_(2 * node, lo, mid, p);
    build_(2 * node + 1, mid + 1, hi, p);
    pull_(node);
}

static void update_(int node, int lo, int hi, int l, int r, long long k, long long a, long long b, long long m, long long s) {
    if (l <= lo && hi <= r) { apply_(node, hi - lo + 1, k, a, b, m, s); return; }
    int mid = (lo + hi) / 2;
    push_(node, lo, mid, hi);
    if (l <= mid) update_(2 * node, lo, mid, l, r, k, a, b, m, s);
    if (r > mid) update_(2 * node + 1, mid + 1, hi, l, r, k, a, b, m, s);
    pull_(node);
}

static long long query_(int node, int lo, int hi, int l, int r, long long paid) {
    if (l <= lo && hi <= r) return T[node].base + T[node].load * paid;
    int mid = (lo + hi) / 2;
    push_(node, lo, mid, hi);
    long long res = 0;
    if (l <= mid) res = query_(2 * node, lo, mid, l, r, paid);
    if (r > mid) res += query_(2 * node + 1, mid + 1, hi, l, r, paid);
    return res;
}

/* ops[i] is {kind, x, y, z}: the numbers of the event after its kind, then zeros. Returns the number of amounts. */
int due_bills(int n, const int* power, int q, int (*ops)[4], long long* out) {
    build_(1, 0, n - 1, power);
    long long tariff = 1, paid = 0;
    int count_ = 0;
    for (int i = 0; i < q; i++) {
        int* op = ops[i];
        if (op[0] == 1) {
            long long v = op[3];
            update_(1, 0, n - 1, op[1] - 1, op[2] - 1, 1, paid, -v * paid, 0, v);
        } else if (op[0] == 2) {
            tariff = op[1];
        } else if (op[0] == 3) {
            paid += tariff * op[1];
        } else {
            out[count_++] = query_(1, 0, n - 1, op[1] - 1, op[2] - 1, paid);
            update_(1, 0, n - 1, op[1] - 1, op[2] - 1, 0, -paid, 0, 1, 0);
        }
    }
    return count_;
}

int main(void) {
    static int power[30005], ops[30005][4];
    static long long out[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &power[i]);
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        int size = ops[i][0] == 1 ? 3 : ops[i][0] == 4 ? 2 : 1;
        for (int j = 1; j <= size; j++) scanf("%d", &ops[i][j]);
    }
    int k = due_bills(n, power, q, ops, out);
    for (int i = 0; i < k; i++) printf("%lld\n", out[i]);
    return 0;
}

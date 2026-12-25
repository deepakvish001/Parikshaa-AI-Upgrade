#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long X[30005], SW[30005], SWX[30005], total_[120005];
static int tag_[120005];

static void apply_(int node, int a, int b, int p) {
    int m = p < a - 1 ? a - 1 : (p > b ? b : p);
    long long at = X[p];
    total_[node] = at * (SW[m] - SW[a - 1]) - (SWX[m] - SWX[a - 1]) + (SWX[b] - SWX[m]) - at * (SW[b] - SW[m]);
    tag_[node] = p;
}

static void push_(int node, int a, int mid, int b) {
    if (tag_[node]) {
        apply_(2 * node, a, mid, tag_[node]);
        apply_(2 * node + 1, mid + 1, b, tag_[node]);
        tag_[node] = 0;
    }
}

static void update_(int node, int a, int b, int l, int r, int p) {
    if (l <= a && b <= r) { apply_(node, a, b, p); return; }
    int mid = (a + b) / 2;
    push_(node, a, mid, b);
    if (l <= mid) update_(2 * node, a, mid, l, r, p);
    if (r > mid) update_(2 * node + 1, mid + 1, b, l, r, p);
    total_[node] = total_[2 * node] + total_[2 * node + 1];
}

static long long query_(int node, int a, int b, int l, int r) {
    if (l <= a && b <= r) return total_[node];
    int mid = (a + b) / 2;
    push_(node, a, mid, b);
    long long res = 0;
    if (l <= mid) res = query_(2 * node, a, mid, l, r);
    if (r > mid) res += query_(2 * node + 1, mid + 1, b, l, r);
    return res;
}

/* ops[i] is {1, l, r, p} or {2, l, r, 0}. Writes the answers of type 2 to out and returns their number. */
int wire_cost(int n, const int* pos, const int* w, int q, int (*ops)[4], long long* out) {
    for (int i = 1; i <= n; i++) {
        X[i] = pos[i - 1];
        SW[i] = SW[i - 1] + w[i - 1];
        SWX[i] = SWX[i - 1] + (long long)w[i - 1] * pos[i - 1];
    }
    apply_(1, 1, n, 1);
    int k = 0;
    for (int i = 0; i < q; i++) {
        if (ops[i][0] == 1) update_(1, 1, n, ops[i][1], ops[i][2], ops[i][3]);
        else out[k++] = query_(1, 1, n, ops[i][1], ops[i][2]);
    }
    return k;
}

int main(void) {
    static int pos[30005], w[30005], ops[30005][4];
    static long long out[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &pos[i]);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &ops[i][0], &ops[i][1], &ops[i][2]);
        if (ops[i][0] == 1) scanf("%d", &ops[i][3]);
    }
    int k = wire_cost(n, pos, w, q, ops, out);
    for (int i = 0; i < k; i++) printf("%lld\n", out[i]);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* ordered[120005];
static long long* prefix_sum[120005];
static int length_of[120005], tag[120005];
static long long total[120005];

static void build(int node, int lo, int hi, const int* demand) {
    int m = hi - lo + 1;
    ordered[node] = (int*)malloc(m * sizeof(int));
    prefix_sum[node] = (long long*)malloc((m + 1) * sizeof(long long));
    length_of[node] = m;
    tag[node] = -1;
    total[node] = 0;
    if (lo == hi) {
        ordered[node][0] = demand[lo - 1];
    } else {
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, demand);
        build(2 * node + 1, mid + 1, hi, demand);
        int i = 0, j = 0, a = length_of[2 * node], b = length_of[2 * node + 1];
        for (int k = 0; k < m; k++) {
            if (j == b || (i < a && ordered[2 * node][i] <= ordered[2 * node + 1][j])) ordered[node][k] = ordered[2 * node][i++];
            else ordered[node][k] = ordered[2 * node + 1][j++];
        }
    }
    prefix_sum[node][0] = 0;
    for (int k = 0; k < m; k++) prefix_sum[node][k + 1] = prefix_sum[node][k] + ordered[node][k];
}

static void apply(int node, int v) {
    int left = 0, right = length_of[node], m = length_of[node];
    while (left < right) {
        int mid = (left + right) / 2;
        if (ordered[node][mid] <= v) left = mid + 1;
        else right = mid;
    }
    total[node] = prefix_sum[node][m] - prefix_sum[node][left] - (long long)v * (m - left);
    tag[node] = v;
}

static void push(int node) {
    if (tag[node] >= 0) {
        apply(2 * node, tag[node]);
        apply(2 * node + 1, tag[node]);
        tag[node] = -1;
    }
}

static void update(int node, int lo, int hi, int l, int r, int v) {
    if (l <= lo && hi <= r) {
        apply(node, v);
        return;
    }
    push(node);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * node, lo, mid, l, r, v);
    if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, v);
    total[node] = total[2 * node] + total[2 * node + 1];
}

static long long ask(int node, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return total[node];
    push(node);
    int mid = (lo + hi) / 2;
    long long got = 0;
    if (l <= mid) got += ask(2 * node, lo, mid, l, r);
    if (r > mid) got += ask(2 * node + 1, mid + 1, hi, l, r);
    return got;
}
/* ops[i] is {type, l, r, v}. Writes the answers of the type 2 operations and returns how many. */
int shortage(int n, const int* demand, int q, int (*ops)[4], long long* answers) {
    build(1, 1, n, demand);
    int count = 0;
    for (int i = 0; i < q; i++) {
        if (ops[i][0] == 1) update(1, 1, n, ops[i][1], ops[i][2], ops[i][3]);
        else answers[count++] = ask(1, 1, n, ops[i][1], ops[i][2]);
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* demand = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &demand[i]);
    int (*ops)[4] = malloc(q * sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
        if (ops[i][0] == 1) scanf("%d", &ops[i][3]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = shortage(n, demand, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}

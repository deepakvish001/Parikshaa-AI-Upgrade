#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void add(int n, long long* tree, int at, long long value) {
    for (; at <= n; at += at & -at) tree[at] += value;
}

static long long bill(const long long* times, const long long* less, const long long* cost, int i) {
    long long a = 0, b = 0;
    for (int at = i; at > 0; at -= at & -at) {
        a += times[at];
        b += less[at];
    }
    return a * cost[i] - b;
}

/* ops[k] is {1, l, r, x} or {2, l, r, 0}. Writes the type 2 answers to out and returns how many. */
int street_bills(int n, const int* rate, int q, int (*ops)[4], long long* out) {
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    long long* times = (long long*)calloc(n + 1, sizeof(long long));
    long long* less = (long long*)calloc(n + 1, sizeof(long long));
    int m = 0;
    for (int i = 0; i < n; i++) cost[i + 1] = cost[i] + rate[i];
    for (int k = 0; k < q; k++) {
        int l = ops[k][1], r = ops[k][2];
        if (ops[k][0] == 1) {
            long long x = ops[k][3];
            add(n, times, l, x);
            add(n, times, r + 1, -x);
            add(n, less, l, x * cost[l - 1]);
            add(n, less, r + 1, -x * cost[r]);
        } else {
            out[m++] = bill(times, less, cost, r) - bill(times, less, cost, l - 1);
        }
    }
    free(cost);
    free(times);
    free(less);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* rate = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &rate[i]);
    int (*ops)[4] = calloc(q, sizeof *ops);
    for (int k = 0; k < q; k++) {
        scanf("%d %d %d", &ops[k][0], &ops[k][1], &ops[k][2]);
        if (ops[k][0] == 1) scanf("%d", &ops[k][3]);
    }
    long long* out = (long long*)malloc(q * sizeof(long long));
    int m = street_bills(n, rate, q, ops, out);
    for (int i = 0; i < m; i++) printf("%lld\n", out[i]);
    return 0;
}

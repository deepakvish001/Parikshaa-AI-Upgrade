#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void add(int n, long long* tree, int at, long long value) {
    for (; at <= n; at += at & -at) tree[at] += value;
}

/* ops[k] is {1, l, r, a, d} or {2, i, 0, 0, 0}. Writes the type 2 answers to out and returns how many. */
int pole_charges(int n, int q, int (*ops)[5], long long* out) {
    long long* slope = (long long*)calloc(n + 1, sizeof(long long));
    long long* base = (long long*)calloc(n + 1, sizeof(long long));
    int m = 0;
    for (int k = 0; k < q; k++) {
        if (ops[k][0] == 1) {
            int l = ops[k][1], r = ops[k][2];
            long long a = ops[k][3], d = ops[k][4];
            add(n, slope, l, d);
            add(n, slope, r + 1, -d);
            add(n, base, l, a - d * l);
            add(n, base, r + 1, d * l - a);
        } else {
            long long s = 0, b = 0;
            for (int at = ops[k][1]; at > 0; at -= at & -at) {
                s += slope[at];
                b += base[at];
            }
            out[m++] = s * ops[k][1] + b;
        }
    }
    free(slope);
    free(base);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int (*ops)[5] = calloc(q, sizeof *ops);
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &ops[k][0], &ops[k][1]);
        if (ops[k][0] == 1) scanf("%d %d %d", &ops[k][2], &ops[k][3], &ops[k][4]);
    }
    long long* out = (long long*)malloc(q * sizeof(long long));
    int m = pole_charges(n, q, ops, out);
    for (int i = 0; i < m; i++) printf("%lld\n", out[i]);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* orders[t] is {l, r, x}; asks[k] is {i, a, b}. Write one answer per ask to out. */
void house_charges(int n, int m, int (*orders)[3], int q, int (*asks)[3], long long* out) {
    int* head = (int*)malloc((m + 1) * sizeof(int));
    int* next = (int*)malloc(2 * q * sizeof(int));
    long long* tree = (long long*)calloc(n + 2, sizeof(long long));
    for (int t = 0; t <= m; t++) head[t] = -1;
    for (int k = 0; k < q; k++) {
        out[k] = 0;
        int b = asks[k][2], a = asks[k][1] - 1;
        next[2 * k] = head[b];
        head[b] = 2 * k;
        next[2 * k + 1] = head[a];
        head[a] = 2 * k + 1;
    }
    for (int t = 1; t <= m; t++) {
        int left = orders[t - 1][0], right = orders[t - 1][1], x = orders[t - 1][2];
        for (int at = left; at <= n; at += at & -at) tree[at] += x;
        for (int at = right + 1; at <= n; at += at & -at) tree[at] -= x;
        for (int e = head[t]; e >= 0; e = next[e]) {
            int k = e / 2;
            long long value = 0;
            for (int at = asks[k][0]; at > 0; at -= at & -at) value += tree[at];
            out[k] += (e % 2 == 0) ? value : -value;
        }
    }
    free(head);
    free(next);
    free(tree);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int (*orders)[3] = malloc(m * sizeof *orders);
    int (*asks)[3] = malloc(q * sizeof *asks);
    for (int k = 0; k < m; k++) scanf("%d %d %d", &orders[k][0], &orders[k][1], &orders[k][2]);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &asks[k][0], &asks[k][1], &asks[k][2]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    house_charges(n, m, orders, q, asks, out);
    for (int k = 0; k < q; k++) printf("%lld\n", out[k]);
    return 0;
}

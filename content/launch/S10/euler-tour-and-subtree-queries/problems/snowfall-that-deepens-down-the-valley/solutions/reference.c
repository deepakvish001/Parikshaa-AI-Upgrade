#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long flat[50005], slope[50005], own[50005];
static void add(long long *tree, int n, int i, long long value) {
    for (; i <= n; i += i & -i) tree[i] += value;
}
static long long total(const long long *tree, int i) {
    long long result = 0;
    for (; i > 0; i &= i - 1) result += tree[i];
    return result;
}

// parent[v] for v = 2..n; event i is {type, v, x, k}. Write the type 2 totals into out and return how many.
int snow_totals(int n, const int *parent, int q, const int (*events)[4], long long *out) {
    static int head[50005], nxt[50005], order[50005], stack[50005], tin[50005], size[50005];
    static long long deep[50005], below[50005];
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int top = 0, len = 0;
    stack[top++] = 1;
    while (top > 0) {
        int v = stack[--top];
        order[len++] = v;
        tin[v] = len;
        size[v] = 1;
        if (v > 1) deep[v] = deep[parent[v]] + 1;
        below[v] = deep[v];
        for (int c = head[v]; c != 0; c = nxt[c]) stack[top++] = c;
    }
    for (int i = n - 1; i > 0; i--) {
        size[parent[order[i]]] += size[order[i]];
        below[parent[order[i]]] += below[order[i]];
    }
    int count = 0;
    for (int i = 0; i < q; i++) {
        int kind = events[i][0], v = events[i][1], x = events[i][2], k = events[i][3];
        int first = tin[v], after = tin[v] + size[v];
        if (kind == 1) {
            long long base = x - k * deep[v];
            add(flat, n, first, base);
            add(flat, n, after, -base);
            add(slope, n, first, k);
            add(slope, n, after, -k);
            add(own, n, first, (long long)size[v] * x + k * (below[v] - deep[v] * size[v]));
        } else {
            long long above = size[v] * total(flat, first) + below[v] * total(slope, first);
            long long under = total(own, after - 1) - total(own, first);
            out[count++] = above + under;
        }
    }
    return count;
}

int main(void) {
    static int parent[50005], events[40005][4];
    static long long out[40005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int i = 0; i < q; i++) {
        if (scanf("%d %d", &events[i][0], &events[i][1]) != 2) return 0;
        if (events[i][0] == 1 && scanf("%d %d", &events[i][2], &events[i][3]) != 2) return 0;
    }
    int count = snow_totals(n, parent, q, (const int (*)[4])events, out);
    for (int i = 0; i < count; i++) printf("%lld\n", out[i]);
    return 0;
}

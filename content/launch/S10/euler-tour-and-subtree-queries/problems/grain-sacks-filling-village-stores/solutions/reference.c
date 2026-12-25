#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long room[50005], held[50005], have[50005];
static int n_all;
static void add(long long *tree, int i, long long value) {
    for (; i <= n_all; i += i & -i) tree[i] += value;
}
static long long total(const long long *tree, int i) {
    long long result = 0;
    for (; i > 0; i &= i - 1) result += tree[i];
    return result;
}
static int next_open(int pos) {
    long long k = total(room, pos - 1) + 1;
    int at = 0, step = 1;
    while (step * 2 <= n_all) step *= 2;
    for (; step > 0; step >>= 1) {
        if (at + step <= n_all && room[at + step] < k) {
            at += step;
            k -= room[at];
        }
    }
    return at + 1;
}

/* Event i is {type, v, L}. Write the type 2 totals into out and return how many. */
int store_totals(int n, const int *parent, const long long *cap, int q, const long long (*events)[3], long long *out) {
    static int head[50005], nxt[50005], order[50005], stack[50005], tin[50005], size[50005], kids[50005];
    n_all = n;
    for (int v = n; v >= 2; v--) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int depth = 0, len = 0;
    stack[depth++] = 1;
    while (depth > 0) {
        int v = stack[--depth];
        order[len++] = v;
        tin[v] = len;
        size[v] = 1;
        int m = 0;
        for (int c = head[v]; c != 0; c = nxt[c]) kids[m++] = c;
        while (m > 0) stack[depth++] = kids[--m];
    }
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    for (int i = 1; i <= n; i++) room[i] = i & -i;
    int count = 0;
    for (int i = 0; i < q; i++) {
        int kind = (int)events[i][0], v = (int)events[i][1];
        long long left = events[i][2];
        int first = tin[v], after = tin[v] + size[v];
        if (kind == 1) {
            int pos = first;
            while (left > 0) {
                pos = next_open(pos);
                if (pos >= after) break;
                int u = order[pos - 1];
                long long give = left < cap[u] - have[u] ? left : cap[u] - have[u];
                have[u] += give;
                left -= give;
                add(held, pos, give);
                if (have[u] == cap[u]) {
                    add(room, pos, -1);
                    pos++;
                }
            }
        } else if (kind == 2) {
            out[count++] = total(held, after - 1) - total(held, first - 1);
        } else if (have[v] > 0) {
            if (have[v] == cap[v]) add(room, first, 1);
            add(held, first, -have[v]);
            have[v] = 0;
        }
    }
    return count;
}

int main(void) {
    static int parent[50005];
    static long long cap[50005], events[40005][3], out[40005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int v = 1; v <= n; v++) if (scanf("%lld", &cap[v]) != 1) return 0;
    for (int i = 0; i < q; i++) {
        if (scanf("%lld %lld", &events[i][0], &events[i][1]) != 2) return 0;
        if (events[i][0] == 1 && scanf("%lld", &events[i][2]) != 1) return 0;
    }
    int count = store_totals(n, parent, cap, q, (const long long (*)[3])events, out);
    for (int i = 0; i < count; i++) printf("%lld\n", out[i]);
    return 0;
}

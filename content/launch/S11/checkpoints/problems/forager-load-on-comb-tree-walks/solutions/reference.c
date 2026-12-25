#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long add, lo, hi;
} Step;

static Step fwd[1 << 17], bwd[1 << 17];
static int base;

static long long apply_step(Step s, long long x) {
    x += s.add;
    return x < s.lo ? s.lo : x > s.hi ? s.hi : x;
}

static Step join(Step f, Step g) {
    Step r = {f.add + g.add, apply_step(g, f.lo), apply_step(g, f.hi)};
    return r;
}

static void pull(int i) {
    fwd[i] = join(fwd[2 * i], fwd[2 * i + 1]);
    bwd[i] = join(bwd[2 * i + 1], bwd[2 * i]);
}

static long long run(int left, int right, long long x, int backward) {
    int first[40], last[40], f = 0, g = 0;
    for (int l = left + base, r = right + base + 1; l < r; l /= 2, r /= 2) {
        if (l & 1) first[f++] = l++;
        if (r & 1) last[g++] = --r;
    }
    if (backward) {
        for (int k = 0; k < g; k++) x = apply_step(bwd[last[k]], x);
        for (int k = f - 1; k >= 0; k--) x = apply_step(bwd[first[k]], x);
    } else {
        for (int k = 0; k < f; k++) x = apply_step(fwd[first[k]], x);
        for (int k = g - 1; k >= 0; k--) x = apply_step(fwd[last[k]], x);
    }
    return x;
}

/* a[v] for v = 1..n; edge i joins ends[2i] and ends[2i+1]; operation i is ops[4i..4i+3]: 1 v d 0 or 2 u v x.
   Writes the answers to out and returns how many there are. */
int forager_loads(int n, long long c, const long long* a, const int* ends, int q, const long long* ops, long long* out) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* list = (int*)malloc(2 * (size_t)n * sizeof(int));
    int* room = (int*)calloc(9 * (size_t)(n + 1), sizeof(int));
    int *par = room, *depth = room + (n + 1), *order = room + 2 * (n + 1), *weight = room + 3 * (n + 1);
    int *heavy = room + 4 * (n + 1), *head = room + 5 * (n + 1), *pos = room + 6 * (n + 1);
    int *fill = room + 7 * (n + 1), *down = room + 8 * (n + 1);
    for (int i = 0; i < 2 * (n - 1); i++) start[ends[i] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int i = 0; i < 2 * (n - 1); i++) list[start[ends[i]] + fill[ends[i]]++] = ends[i ^ 1];
    order[0] = 1;
    for (int k = 0, filled = 1; k < filled; k++) {
        int v = order[k];
        for (int e = start[v]; e < start[v + 1]; e++) {
            int w = list[e];
            if (w != par[v]) {
                par[w] = v;
                depth[w] = depth[v] + 1;
                order[filled++] = w;
            }
        }
    }
    for (int k = n - 1; k >= 0; k--) {
        int v = order[k], p = par[v];
        weight[v]++;
        if (!p) continue;
        weight[p] += weight[v];
        if (!heavy[p] || weight[v] > weight[heavy[p]]) heavy[p] = v;
    }
    int used = 0;
    for (int k = 0; k < n; k++) {
        int v = order[k];
        if (v == 1 || heavy[par[v]] != v)
            for (int w = v; w; w = heavy[w]) {
                head[w] = v;
                pos[w] = used++;
            }
    }
    base = 1;
    while (base < n) base *= 2;
    Step empty = {0, 0, c};
    for (int i = 0; i < 2 * base; i++) fwd[i] = bwd[i] = empty;
    for (int v = 1; v <= n; v++) {
        Step s = {a[v], 0, c};
        fwd[base + pos[v]] = bwd[base + pos[v]] = s;
    }
    for (int i = base - 1; i > 0; i--) pull(i);
    int answers = 0;
    for (int j = 0; j < q; j++) {
        const long long* op = ops + 4 * j;
        if (op[0] == 1) {
            int i = base + pos[op[1]];
            Step s = {op[2], 0, c};
            fwd[i] = bwd[i] = s;
            while (i > 1) {
                i /= 2;
                pull(i);
            }
            continue;
        }
        int u = (int)op[1], v = (int)op[2], count = 0;
        long long x = op[3];
        while (head[u] != head[v]) {
            if (depth[head[u]] >= depth[head[v]]) {
                x = run(pos[head[u]], pos[u], x, 1);
                u = par[head[u]];
            } else {
                down[count++] = v;
                v = par[head[v]];
            }
        }
        if (pos[u] >= pos[v]) x = run(pos[v], pos[u], x, 1);
        else x = run(pos[u], pos[v], x, 0);
        for (int k = count - 1; k >= 0; k--) x = run(pos[head[down[k]]], pos[down[k]], x, 0);
        out[answers++] = x;
    }
    free(start);
    free(list);
    free(room);
    return answers;
}

int main(void) {
    int n, q;
    long long c;
    if (scanf("%d %lld %d", &n, &c, &q) != 3) return 0;
    long long* a = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 1; v <= n; v++) scanf("%lld", &a[v]);
    int* ends = (int*)malloc(2 * (size_t)n * sizeof(int));
    for (int i = 0; i < 2 * (n - 1); i++) scanf("%d", &ends[i]);
    long long* ops = (long long*)calloc(4 * (size_t)q, sizeof(long long));
    for (int i = 0; i < q; i++) {
        long long* op = ops + 4 * i;
        scanf("%lld %lld %lld", &op[0], &op[1], &op[2]);
        if (op[0] == 2) scanf("%lld", &op[3]);
    }
    long long* out = (long long*)malloc((size_t)q * sizeof(long long));
    int count = forager_loads(n, c, a, ends, q, ops, out);
    for (int i = 0; i < count; i++) printf("%lld\n", out[i]);
    free(a);
    free(ends);
    free(ops);
    free(out);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long total, low, high, fall;
} Part;

static Part joined(Part f, Part g) {
    Part r;
    r.total = f.total + g.total;
    r.low = f.total + g.low < f.low ? f.total + g.low : f.low;
    r.high = f.total + g.high > f.high ? f.total + g.high : f.high;
    r.fall = f.fall > g.fall ? f.fall : g.fall;
    if (f.high - f.total - g.low > r.fall) r.fall = f.high - f.total - g.low;
    return r;
}
/* a[1..n], link i joins x[i] and y[i]; op i is op[5i..5i+4]. Write the answers of type 2 into out and return their number. */
int fly_probes(int n, const int* a, const int* x, const int* y, int count, const int* op, long long* out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int m = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[m] = y[i]; nxt[m] = head[x[i]]; head[x[i]] = m++;
        to[m] = x[i]; nxt[m] = head[y[i]]; head[y[i]] = m++;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    order[0] = 1;
    int seen = 1;
    for (int h = 0; h < n; h++) {
        int v = order[h];
        for (int i = head[v]; i >= 0; i = nxt[i])
            if (to[i] != parent[v]) {
                parent[to[i]] = v;
                depth[to[i]] = depth[v] + 1;
                order[seen++] = to[i];
            }
    }
    int* below = (int*)malloc((n + 1) * sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* top = (int*)calloc(n + 1, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* who = (int*)malloc(n * sizeof(int));
    for (int i = 0; i <= n; i++) below[i] = 1;
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], p = parent[v];
        below[p] += below[v];
        if (!heavy[p] || below[v] > below[heavy[p]]) heavy[p] = v;
    }
    int at = 0;
    for (int i = 0; i < n; i++) {
        int v = order[i];
        if (v == 1 || heavy[parent[v]] != v)
            for (int w = v; w; w = heavy[w]) {
                top[w] = v;
                place[w] = at;
                who[at++] = w;
            }
    }
    int size = 1;
    while (size < n) size *= 2;
    Part* down = (Part*)calloc(2 * size, sizeof(Part));
    Part* up = (Part*)calloc(2 * size, sizeof(Part));
    for (int i = 0; i < n; i++) {
        long long w = a[who[i]];
        Part leaf = {w, w, w, 0};
        down[size + i] = up[size + i] = leaf;
    }
    for (int i = size - 1; i > 0; i--) {
        down[i] = joined(down[2 * i], down[2 * i + 1]);
        up[i] = joined(up[2 * i + 1], up[2 * i]);
    }
    int answers = 0;
    for (int q = 0; q < count; q++) {
        const int* o = op + 5 * q;
        if (o[0] == 1) {
            int i = size + place[o[1]];
            long long w = o[2];
            Part leaf = {w, w, w, 0};
            down[i] = up[i] = leaf;
            for (i /= 2; i; i /= 2) {
                down[i] = joined(down[2 * i], down[2 * i + 1]);
                up[i] = joined(up[2 * i + 1], up[2 * i]);
            }
            continue;
        }
        int u = o[1], v = o[2];
        long long c = o[3], charge = o[4];
        int rise[64][2], fall[64][2], rc = 0, fc = 0;
        while (top[u] != top[v]) {
            if (depth[top[u]] >= depth[top[v]]) {
                rise[rc][0] = place[top[u]];
                rise[rc++][1] = place[u];
                u = parent[top[u]];
            } else {
                fall[fc][0] = place[top[v]];
                fall[fc++][1] = place[v];
                v = parent[top[v]];
            }
        }
        if (place[u] >= place[v]) {
            rise[rc][0] = place[v];
            rise[rc++][1] = place[u];
        } else {
            fall[fc][0] = place[u];
            fall[fc++][1] = place[v];
        }
        int dead = 0;
        for (int piece = 0; piece < rc + fc && !dead; piece++) {
            int backwards = piece < rc;
            int lo = backwards ? rise[piece][0] : fall[fc - 1 - (piece - rc)][0];
            int hi = backwards ? rise[piece][1] : fall[fc - 1 - (piece - rc)][1];
            int nodes[64], right[64], k = 0, r = 0;
            for (lo += size, hi += size + 1; lo < hi; lo /= 2, hi /= 2) {
                if (lo & 1) nodes[k++] = lo++;
                if (hi & 1) right[r++] = --hi;
            }
            while (r > 0) nodes[k++] = right[--r];
            const Part* table = backwards ? up : down;
            for (int j = 0; j < k && !dead; j++) {
                int node = nodes[backwards ? k - 1 - j : j];
                if (charge + table[node].low >= 0 && table[node].fall <= c) {
                    long long free_end = charge + table[node].total;
                    long long capped = c + table[node].total - table[node].high;
                    charge = free_end < capped ? free_end : capped;
                    continue;
                }
                while (node < size) {
                    int first = backwards ? 2 * node + 1 : 2 * node;
                    if (charge + table[first].low >= 0 && table[first].fall <= c) {
                        long long free_end = charge + table[first].total;
                        long long capped = c + table[first].total - table[first].high;
                        charge = free_end < capped ? free_end : capped;
                        node = first ^ 1;
                    } else {
                        node = first;
                    }
                }
                charge = -who[node - size];
                dead = 1;
            }
        }
        out[answers++] = charge;
    }
    free(head); free(nxt); free(to); free(parent); free(depth); free(order);
    free(below); free(heavy); free(top); free(place); free(who); free(down); free(up);
    return answers;
}

int main(void) {
    int n, count;
    if (scanf("%d %d", &n, &count) != 2) return 0;
    int* a = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &x[i], &y[i]);
    int* op = (int*)calloc(5 * count, sizeof(int));
    for (int q = 0; q < count; q++) {
        int* o = op + 5 * q;
        scanf("%d %d %d", &o[0], &o[1], &o[2]);
        if (o[0] == 2) scanf("%d %d", &o[3], &o[4]);
    }
    long long* out = (long long*)malloc(count * sizeof(long long));
    int answers = fly_probes(n, a, x, y, count, op, out);
    for (int i = 0; i < answers; i++) printf("%lld\n", out[i]);
    return 0;
}

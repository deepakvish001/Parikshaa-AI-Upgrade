#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long s, lo, hi, fall; } Node;
static Node fwd[1 << 16], back[1 << 16];
static long long max2(long long a, long long b) { return a > b ? a : b; }
static Node join(Node a, Node b) {
    Node c = {a.s + b.s, a.lo < a.s + b.lo ? a.lo : a.s + b.lo, max2(a.hi, a.s + b.hi),
        max2(max2(a.fall, b.fall), a.hi - a.s - b.lo)};
    return c;
}
static Node leaf(long long x) {
    Node c = {x, x < 0 ? x : 0, x > 0 ? x : 0, x < 0 ? -x : 0};
    return c;
}
static void pull(int k) {
    fwd[k] = join(fwd[2 * k], fwd[2 * k + 1]);
    back[k] = join(back[2 * k + 1], back[2 * k]);
}
static long long C_max;
static long long apply(long long x, Node t) {
    if (x < 0 || x + t.lo < 0 || t.fall > C_max) return -1;
    long long a = x + t.s, b = C_max + t.s - t.hi;
    return a < b ? a : b;
}
/* passes x over positions l..r, upward (dir 1) or downward (dir 0) */
static long long pass(int P, int l, int r, int up, long long x) {
    int left[40], right[40], a = 0, b = 0;
    for (l += P, r += P + 1; l < r; l >>= 1, r >>= 1) {
        if (l & 1) left[a++] = l++;
        if (r & 1) right[b++] = --r;
    }
    if (up) {
        for (int j = 0; j < b; j++) x = apply(x, back[right[j]]);
        for (int j = a - 1; j >= 0; j--) x = apply(x, back[left[j]]);
    } else {
        for (int j = 0; j < a; j++) x = apply(x, fwd[left[j]]);
        for (int j = b - 1; j >= 0; j--) x = apply(x, fwd[right[j]]);
    }
    return x;
}

/* Each query is {1, i, w, 0} or {2, u, v, s}. Writes the answers of type 2 and returns their number. */
int send_signals(int n, long long C, const int* parent, const long long* w, int q, long long (*queries)[4], long long* answers) {
    int* depth = calloc(n + 1, sizeof(int));
    int* size = calloc(n + 1, sizeof(int));
    int* heavy = calloc(n + 1, sizeof(int));
    int* head = calloc(n + 1, sizeof(int));
    int* pos = calloc(n + 1, sizeof(int));
    C_max = C;
    for (int i = 1; i <= n; i++) size[i] = 1;
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        size[p] += size[i];
        if (heavy[p] == 0 || size[i] > size[heavy[p]]) heavy[p] = i;
    }
    int at = 0;
    for (int i = 1; i <= n; i++) {
        if (i != 1 && heavy[parent[i]] == i) continue;
        for (int v = i; v; v = heavy[v]) {
            head[v] = i;
            pos[v] = at++;
        }
    }
    int P = 1;
    while (P < n) P *= 2;
    for (int i = 2; i <= n; i++) fwd[P + pos[i]] = back[P + pos[i]] = leaf(w[i]);
    for (int k = P - 1; k > 0; k--) pull(k);
    int count_ = 0;
    int ls[64], rs[64];
    for (int t = 0; t < q; t++) {
        long long* query = queries[t];
        if (query[0] == 1) {
            int k = P + pos[query[1]];
            fwd[k] = back[k] = leaf(query[2]);
            for (k /= 2; k; k /= 2) pull(k);
            continue;
        }
        int u = (int)query[1], v = (int)query[2], m = 0;
        long long x = query[3];
        while (head[u] != head[v]) {
            if (depth[head[u]] >= depth[head[v]]) {
                x = pass(P, pos[head[u]], pos[u], 1, x);
                u = parent[head[u]];
            } else {
                ls[m] = pos[head[v]];
                rs[m++] = pos[v];
                v = parent[head[v]];
            }
        }
        if (pos[u] > pos[v]) {
            x = pass(P, pos[v] + 1, pos[u], 1, x);
        } else if (pos[v] > pos[u]) {
            ls[m] = pos[u] + 1;
            rs[m++] = pos[v];
        }
        for (int j = m - 1; j >= 0; j--) x = pass(P, ls[j], rs[j], 0, x);
        answers[count_++] = x;
    }
    free(depth);
    free(size);
    free(heavy);
    free(head);
    free(pos);
    return count_;
}

int main(void) {
    int n, q;
    long long C;
    if (scanf("%d %d %lld", &n, &q, &C) != 3) return 0;
    int* parent = calloc(n + 1, sizeof(int));
    long long* w = calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%lld", &w[i]);
    long long (*queries)[4] = calloc(q, sizeof(*queries));
    long long* answers = calloc(q, sizeof(long long));
    for (int t = 0; t < q; t++) {
        scanf("%lld %lld %lld", &queries[t][0], &queries[t][1], &queries[t][2]);
        if (queries[t][0] == 2) scanf("%lld", &queries[t][3]);
    }
    int k = send_signals(n, C, parent, w, q, queries, answers);
    for (int i = 0; i < k; i++) printf("%lld\n", answers[i]);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *tin, *ordr, *par, *sz, *top_of, *heavy, *end_a, *end_b;
static long long* far_;

static int lca(int a, int b) {
    while (top_of[a] != top_of[b]) {
        if (tin[top_of[a]] < tin[top_of[b]]) {
            int t = a;
            a = b;
            b = t;
        }
        a = par[top_of[a]];
    }
    return tin[a] < tin[b] ? a : b;
}

static long long dist(int a, int b) { return far_[a] + far_[b] - 2 * far_[lca(a, b)]; }

static void join_ends(int node) {
    int l = 2 * node, r = l + 1;
    if (!end_a[l] || !end_a[r]) {
        int s = end_a[l] ? l : r;
        end_a[node] = end_a[s];
        end_b[node] = end_b[s];
        return;
    }
    int a = end_a[l], b = end_b[l], c = end_a[r], d = end_b[r];
    int p[12] = {a, b, c, d, a, c, a, d, b, c, b, d};
    long long length = -1;
    for (int i = 0; i < 12; i += 2) {
        long long x = dist(p[i], p[i + 1]);
        if (x > length) {
            length = x;
            end_a[node] = p[i];
            end_b[node] = p[i + 1];
        }
    }
}

static int by_value(const void* x, const void* y) { return *(const int*)x - *(const int*)y; }
/* cables holds x, y, len; report i is v followed by k cable numbers. Writes q answers. */
void farthest_after_cuts(int n, const int* cables, int q, const int* v, const int* k, const int* broken, long long* answers) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* len = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int e = 0;
    for (int j = 0; j < n - 1; j++) {
        for (int side = 0; side < 2; side++) {
            int x = cables[3 * j + side], y = cables[3 * j + 1 - side];
            to[e] = y;
            len[e] = cables[3 * j + 2];
            nxt[e] = head[x];
            head[x] = e++;
        }
    }
    tin = (int*)calloc(n + 1, sizeof(int));
    ordr = (int*)calloc(n, sizeof(int));
    par = (int*)calloc(n + 1, sizeof(int));
    sz = (int*)calloc(n + 1, sizeof(int));
    top_of = (int*)calloc(n + 1, sizeof(int));
    heavy = (int*)calloc(n + 1, sizeof(int));
    far_ = (long long*)calloc(n + 1, sizeof(long long));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int count = 1;
    first[0] = 1;
    for (int i = 0; i < count; i++) {
        int x = first[i];
        for (int t = head[x]; t >= 0; t = nxt[t]) {
            int y = to[t];
            if (y == par[x]) continue;
            par[y] = x;
            far_[y] = far_[x] + len[t];
            first[count++] = y;
        }
    }
    for (int i = 1; i <= n; i++) sz[i] = 1;
    for (int i = n - 1; i > 0; i--) {
        int x = first[i], p = par[x];
        sz[p] += sz[x];
        if (!heavy[p] || sz[heavy[p]] < sz[x]) heavy[p] = x;
    }
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int height = 0, placed = 0;
    stack[height++] = 1;
    top_of[1] = 1;
    while (height > 0) {
        int x = stack[--height];
        tin[x] = placed;
        ordr[placed++] = x;
        for (int t = head[x]; t >= 0; t = nxt[t]) {
            int y = to[t];
            if (y != par[x] && y != heavy[x]) {
                top_of[y] = y;
                stack[height++] = y;
            }
        }
        if (heavy[x]) {
            top_of[heavy[x]] = top_of[x];
            stack[height++] = heavy[x];
        }
    }
    int size = 1;
    while (size < n) size *= 2;
    end_a = (int*)calloc(2 * size, sizeof(int));
    end_b = (int*)calloc(2 * size, sizeof(int));
    for (int i = 0; i < n; i++) end_a[size + i] = end_b[size + i] = ordr[i];
    for (int node = size - 1; node > 0; node--) join_ends(node);
    int* keys = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0, at = 0; i < q; i++) {
        int m = k[i], s = v[i];
        for (int j = 0; j < m; j++) {
            const int* c = cables + 3 * (broken[at + j] - 1);
            keys[j] = tin[par[c[1]] == c[0] ? c[1] : c[0]];
        }
        at += m;
        qsort(keys, m, sizeof(int), by_value);
        int root = 1;
        for (int j = 0; j < m; j++) {
            int c = ordr[keys[j]];
            if (tin[c] <= tin[s] && tin[s] < tin[c] + sz[c]) root = c;
        }
        int start = tin[root], stop = tin[root] + sz[root];
        long long best = 0;
        for (int j = 0; j <= m; j++) {
            int a = start, b;
            if (j == m) {
                b = stop;
            } else {
                int c = ordr[keys[j]];
                if (!(start <= tin[c] && tin[c] < stop && c != root)) continue;
                b = tin[c];
                start = tin[c] + sz[c];
            }
            for (int lo = a + size, hi = b + size; lo < hi; lo /= 2, hi /= 2) {
                int nodes[2], found = 0;
                if (lo & 1) nodes[found++] = lo++;
                if (hi & 1) nodes[found++] = --hi;
                for (int t = 0; t < found; t++) {
                    long long x = dist(s, end_a[nodes[t]]), y = dist(s, end_b[nodes[t]]);
                    if (x > best) best = x;
                    if (y > best) best = y;
                }
            }
        }
        answers[i] = best;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* cables = (int*)malloc((3 * (size_t)n) * sizeof(int));
    for (int i = 0; i < 3 * (n - 1); i++) scanf("%d", &cables[i]);
    int* v = (int*)malloc(q * sizeof(int));
    int* k = (int*)malloc(q * sizeof(int));
    int* broken = (int*)malloc(20005 * sizeof(int));
    for (int i = 0, at = 0; i < q; i++) {
        scanf("%d %d", &v[i], &k[i]);
        for (int j = 0; j < k[i]; j++) scanf("%d", &broken[at++]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    farthest_after_cuts(n, cables, q, v, k, broken, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}

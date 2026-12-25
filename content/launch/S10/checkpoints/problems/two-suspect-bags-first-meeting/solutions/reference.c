#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int depth_of[20005];
static int up[16][20005];

static void build(int n, const int* edges) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* near = (int*)malloc(2 * n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < 2 * (n - 1); i++) start[edges[i]]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int i = 0; i < 2 * (n - 1); i++) near[--start[edges[i]]] = edges[i ^ 1];
    for (int v = 0; v <= n; v++) up[0][v] = 1;
    order[0] = 1;
    for (int at = 0, size = 1; at < size; at++) {
        int v = order[at];
        for (int i = start[v]; i < start[v + 1]; i++) {
            int w = near[i];
            if (w == up[0][v]) continue;
            up[0][w] = v;
            depth_of[w] = depth_of[v] + 1;
            order[size++] = w;
        }
    }
    for (int j = 1; j < 16; j++)
        for (int v = 0; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    free(start);
    free(near);
    free(order);
}

static int rise(int v, int k) {
    for (int j = 0; k; j++, k >>= 1)
        if (k & 1) v = up[j][v];
    return v;
}

static int lca(int x, int y) {
    if (depth_of[x] < depth_of[y]) {
        int s = x;
        x = y;
        y = s;
    }
    x = rise(x, depth_of[x] - depth_of[y]);
    if (x == y) return x;
    for (int j = 15; j >= 0; j--)
        if (up[j][x] != up[j][y]) {
            x = up[j][x];
            y = up[j][y];
        }
    return up[0][x];
}

static int dist(int x, int y) {
    return depth_of[x] + depth_of[y] - 2 * depth_of[lca(x, y)];
}

static int step(int x, int y, int k) {
    int top = lca(x, y);
    if (k <= depth_of[x] - depth_of[top]) return rise(x, k);
    return rise(y, depth_of[x] + depth_of[y] - 2 * depth_of[top] - k);
}

static int deeper(int x, int y) {
    return depth_of[x] >= depth_of[y] ? x : y;
}
/* edges holds x0 y0 x1 y1 ...; queries holds a b t c d u for each pair. Write w x y per pair, w = -1 if never. */
void first_meetings(int n, const int* edges, int q_count, const int* queries, int* out) {
    build(n, edges);
    for (int k = 0; k < q_count; k++) {
        const int* one = queries + 6 * k;
        int a = one[0], b = one[1], t = one[2], c = one[3], d = one[4], u = one[5];
        int* r = out + 3 * k;
        r[0] = -1;
        r[1] = r[2] = 0;
        int ab = lca(a, b);
        int p = deeper(ab, deeper(lca(a, c), lca(b, c)));
        int q = deeper(ab, deeper(lca(a, d), lca(b, d)));
        if (p == q && dist(c, p) + dist(p, d) != dist(c, d)) continue;
        if (dist(a, p) > dist(a, q)) {
            int s = p;
            p = q;
            q = s;
        }
        int length = dist(p, q);
        int first = t + dist(a, p);
        int second = u + dist(c, p);
        if (dist(c, p) <= dist(c, q)) {
            if (first == second) {
                r[0] = 2 * first;
                r[1] = r[2] = p;
            }
            continue;
        }
        int off = second - first;
        if (off < 0 || off > 2 * length) continue;
        int x = step(p, q, off / 2), y = step(p, q, (off + 1) / 2);
        r[0] = first + second;
        r[1] = x < y ? x : y;
        r[2] = x > y ? x : y;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* edges = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 2 * (n - 1); i++) scanf("%d", &edges[i]);
    int* queries = (int*)malloc(6 * (size_t)q * sizeof(int));
    for (int i = 0; i < 6 * q; i++) scanf("%d", &queries[i]);
    int* out = (int*)malloc(3 * (size_t)q * sizeof(int));
    first_meetings(n, edges, q, queries, out);
    for (int k = 0; k < q; k++) {
        if (out[3 * k] < 0) printf("-1\n");
        else printf("%d %d %d\n", out[3 * k], out[3 * k + 1], out[3 * k + 2]);
    }
    free(edges);
    free(queries);
    free(out);
    return 0;
}

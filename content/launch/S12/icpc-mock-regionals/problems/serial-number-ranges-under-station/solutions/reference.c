#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int n_all, head[50005], tin[50005], where_is[50005], tree[50005], sz[50005], heavy[50005], slot_of[50005], value[50005];
static const int* up;

static void mark(int k, int delta) {
    int a = where_is[k], b = where_is[k + 1];
    while (head[a] != head[b]) {
        if (head[a] > head[b]) a = up[head[a]];
        else b = up[head[b]];
    }
    for (int i = tin[a < b ? a : b]; i <= n_all; i += i & -i) tree[i] += delta;
}

static int total(int i) {
    int s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
}

/* queries holds q triples (kind, u, v). Writes the answers into out and returns how many. */
int answer_dispatcher(int n, const int* parent, const int* serial, int q, const int* queries, int* out) {
    n_all = n;
    up = parent;
    for (int v = 1; v <= n; v++) sz[v] = 1;
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        sz[p] += sz[v];
        if (heavy[p] == 0 || sz[v] > sz[heavy[p]]) heavy[p] = v;
    }
    head[1] = 1;
    tin[1] = 1;
    slot_of[1] = 2;
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        head[v] = heavy[p] == v ? head[p] : v;
        tin[v] = slot_of[p];
        slot_of[p] += sz[v];
        slot_of[v] = tin[v] + 1;
    }
    for (int v = 1; v <= n; v++) {
        value[v] = serial[v];
        where_is[value[v]] = v;
    }
    for (int k = 1; k < n; k++) mark(k, 1);
    int made = 0;
    for (int i = 0; i < q; i++) {
        int kind = queries[3 * i], u = queries[3 * i + 1], v = queries[3 * i + 2];
        if (kind == 2) {
            int inside = total(tin[u] + sz[u] - 1) - total(tin[u] - 1);
            out[made++] = sz[u] - inside;
            continue;
        }
        int a = value[u], b = value[v];
        int near[4] = {a - 1, a, b - 1, b};
        for (int round = 0; round < 2; round++) {
            for (int x = 0; x < 4; x++) {
                int seen = 0;
                for (int y = 0; y < x; y++)
                    if (near[y] == near[x]) seen = 1;
                if (!seen && near[x] >= 1 && near[x] < n) mark(near[x], round ? 1 : -1);
            }
            if (round == 0) {
                value[u] = b;
                value[v] = a;
                where_is[a] = v;
                where_is[b] = u;
            }
        }
    }
    return made;
}

int main(void) {
    static int parent[50005], serial[50005], queries[150005], out[50005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) scanf("%d", &parent[v]);
    for (int v = 1; v <= n; v++) scanf("%d", &serial[v]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &queries[i]);
    int made = answer_dispatcher(n, parent, serial, q, queries, out);
    for (int i = 0; i < made; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}

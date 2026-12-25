#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[17][50005];

static int walk(int v, int steps) {
    for (int j = 0; steps > 0; j++, steps >>= 1)
        if (steps & 1) v = up[j][v];
    return v;
}
/* to[i] is where the trail from clearing i leads (1-based). Writes one answer per question into out. */
void first_meet(int n, const int* to, int q, const int* qa, const int* qb, int* out) {
    static int indeg[50005], order[50005], depth[50005], loop[50005], place[50005], len[50005];
    for (int v = 1; v <= n; v++) indeg[to[v]]++;
    int count = 0;
    for (int v = 1; v <= n; v++)
        if (indeg[v] == 0) order[count++] = v;
    for (int i = 0; i < count; i++) {
        int w = to[order[i]];
        if (--indeg[w] == 0) order[count++] = w;
    }
    for (int v = 1; v <= n; v++) {
        if (indeg[v] > 0 && loop[v] == 0) {
            int u = v, k = 0;
            while (loop[u] == 0) {
                loop[u] = v;
                place[u] = k++;
                u = to[u];
            }
            len[v] = k;
        }
    }
    for (int i = count - 1; i >= 0; i--) {
        int v = order[i];
        depth[v] = depth[to[v]] + 1;
        loop[v] = loop[to[v]];
        place[v] = place[to[v]];
    }
    for (int v = 1; v <= n; v++) up[0][v] = to[v];
    for (int j = 1; j < 17; j++)
        for (int v = 1; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    for (int i = 0; i < q; i++) {
        int a = qa[i], b = qb[i];
        int meet = -1;
        if (loop[a] == loop[b]) {
            int da = depth[a], db = depth[b];
            int early = db - da;
            if (early >= 0 && early < da && walk(a, early) == walk(b, 2 * early)) {
                meet = early;
            } else {
                int length = len[loop[a]];
                int start = (db + 1) / 2;
                if (da > start) start = da;
                int want = (place[a] - da) - (place[b] - db);
                meet = start + ((want - start) % length + length) % length;
            }
        }
        out[i] = meet;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int to[50005], qa[40005], qb[40005], out[40005];
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &qa[i], &qb[i]);
    first_meet(n, to, q, qa, qb, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}

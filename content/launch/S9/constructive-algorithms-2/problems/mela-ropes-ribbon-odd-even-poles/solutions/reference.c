#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* need[i] for pole i; rope j joins a[j] and b[j]. Fill chosen; return 0 if impossible. */
int tie_ribbons(int n, int m, const int* need, const int* a, const int* b, int* chosen) {
    static int head[50005], nxt[100010], to[100010], parent[50005], up[50005], order[50005], got[50005];
    static char seen[50005], tree[50005];
    for (int i = 1; i <= n; i++) head[i] = up[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = e % 2 == 0 ? a[e / 2] : b[e / 2];
        to[e] = e % 2 == 0 ? b[e / 2] : a[e / 2];
        nxt[e] = head[from];
        head[from] = e;
    }
    int size = 0;
    for (int root = 1; root <= n; root++) {
        if (seen[root]) continue;
        seen[root] = 1;
        order[size++] = root;
        for (int at = size - 1; at < size; at++) {
            int u = order[at];
            for (int e = head[u]; e >= 0; e = nxt[e]) {
                int v = to[e];
                if (!seen[v]) {
                    seen[v] = 1;
                    parent[v] = u;
                    up[v] = e / 2;
                    tree[e / 2] = 1;
                    order[size++] = v;
                }
            }
        }
    }
    for (int j = 0; j < m; j++)
        if (!tree[j]) {
            chosen[j] = a[j];
            got[a[j]] ^= 1;
        }
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], j = up[v];
        if (j < 0) {
            if (got[v] != need[v]) return 0;
            continue;
        }
        int pole = got[v] != need[v] ? v : parent[v];
        chosen[j] = pole;
        got[pole] ^= 1;
    }
    return 1;
}

int main(void) {
    static int need[50005], a[50005], b[50005], chosen[50005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &need[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &a[j], &b[j]);
    if (!tie_ribbons(n, m, need, a, b, chosen)) {
        puts("NO");
        return 0;
    }
    puts("YES");
    for (int j = 0; j < m; j++) printf("%d%c", chosen[j], j + 1 < m ? ' ' : '\n');
    return 0;
}

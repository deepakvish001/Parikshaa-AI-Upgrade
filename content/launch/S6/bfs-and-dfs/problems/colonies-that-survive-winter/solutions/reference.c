#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* g[i-1] is the grain of nest i. Returns the surviving colonies and writes the nests in them. */
int winter_survivors(int n, int m, const long long* g, const int* u, const int* v, long long need, int* nests) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* seen = calloc(n + 1, sizeof(int));
    int* todo = malloc((n + 1) * sizeof(int));
    int e = 0, alive = 0;
    *nests = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
    }
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        int top = 0, size = 0;
        long long grain = 0;
        todo[top++] = start;
        while (top > 0) {
            int x = todo[--top];
            grain += g[x - 1];
            size++;
            for (int k = head[x]; k >= 0; k = nxt[k])
                if (!seen[to[k]]) {
                    seen[to[k]] = 1;
                    todo[top++] = to[k];
                }
        }
        if (grain >= need * size) {
            alive++;
            *nests += size;
        }
    }
    free(head); free(nxt); free(to); free(seen); free(todo);
    return alive;
}

int main(void) {
    int n, m;
    long long need;
    if (scanf("%d %d %lld", &n, &m, &need) != 3) return 0;
    long long* g = malloc((n + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &g[i]);
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int nests;
    int alive = winter_survivors(n, m, g, u, v, need, &nests);
    printf("%d %d\n", alive, nests);
    free(g); free(u); free(v);
    return 0;
}

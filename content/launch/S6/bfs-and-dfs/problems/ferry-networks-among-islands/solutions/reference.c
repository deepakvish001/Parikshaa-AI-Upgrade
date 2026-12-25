#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ferry i joins u[i] and v[i]. Return the number of networks. */
int count_networks(int n, int m, const int* u, const int* v) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* seen = calloc(n + 1, sizeof(int));
    int* todo = malloc((n + 1) * sizeof(int));
    int e = 0, networks = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
    }
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = ++networks;
        int top = 0;
        todo[top++] = start;
        while (top > 0) {
            int x = todo[--top];
            for (int k = head[x]; k >= 0; k = nxt[k])
                if (!seen[to[k]]) {
                    seen[to[k]] = networks;
                    todo[top++] = to[k];
                }
        }
    }
    free(head); free(nxt); free(to); free(seen); free(todo);
    return networks;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", count_networks(n, m, u, v));
    free(u); free(v);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road i joins a[i] and b[i]. Writes '1' or '0' for every road into answer and ends it with '\0'. */
void odd_round_roads(int n, int m, const int* a, const int* b, char* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* dep = (int*)calloc(n + 1, sizeof(int));
    int* group = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    char* odd = (char*)calloc(n + 1, 1);
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    int seen = 0;
    for (int root = 1; root <= n; root++) {
        if (tin[root]) continue;
        order[seen++] = root;
        tin[root] = low[root] = seen;
        int size = 0;
        stack[size++] = root;
        while (size > 0) {
            int v = stack[size - 1];
            int e = head[v];
            if (e >= 0) {
                head[v] = nxt[e];
                int u = to[e];
                if (!tin[u]) {
                    order[seen++] = u;
                    tin[u] = low[u] = seen;
                    par[u] = v;
                    dep[u] = dep[v] + 1;
                    stack[size++] = u;
                } else if (tin[u] < low[v]) low[v] = tin[u];
            } else {
                size--;
                if (par[v] && low[v] < low[par[v]]) low[par[v]] = low[v];
            }
        }
    }
    for (int i = 0; i < seen; i++) {
        int v = order[i], p = par[v];
        if (p) group[v] = low[v] >= tin[p] ? v : group[p];
    }
    for (int i = 0; i < m; i++)
        if ((dep[a[i]] - dep[b[i]]) % 2 == 0) odd[group[tin[a[i]] > tin[b[i]] ? a[i] : b[i]]] = 1;
    for (int i = 0; i < m; i++) answer[i] = odd[group[tin[a[i]] > tin[b[i]] ? a[i] : b[i]]] ? '1' : '0';
    answer[m] = '\0';
    free(head); free(nxt); free(to); free(tin); free(low); free(par);
    free(dep); free(group); free(stack); free(order); free(odd);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    char* answer = (char*)malloc(m + 1);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    odd_round_roads(n, m, a, b, answer);
    int ones = 0;
    for (int i = 0; i < m; i++) ones += answer[i] == '1';
    printf("%d\n", ones);
    if (m) printf("%s\n", answer);
    free(a); free(b); free(answer);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road i joins a[i] and b[i]. Writes the risky villages in increasing order into found and returns how many. */
int splitting_villages(int n, int m, const char* clinic, const int* a, const int* b, int* found) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* top = (int*)calloc(n + 1, sizeof(int));
    int* mark = (int*)calloc(n + 1, sizeof(int));
    int* under = (int*)calloc(n + 1, sizeof(int));
    int* parts = (int*)calloc(n + 1, sizeof(int));
    int* cut = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    for (int v = 1; v <= n; v++) under[v] = mark[v] = clinic[v - 1] == 'C';
    int timer = 0;
    for (int root = 1; root <= n; root++) {
        if (tin[root]) continue;
        tin[root] = low[root] = ++timer;
        top[root] = root;
        int size = 0;
        stack[size++] = root;
        while (size > 0) {
            int v = stack[size - 1];
            int e = head[v];
            if (e >= 0) {
                head[v] = nxt[e];
                int u = to[e];
                if (!tin[u]) {
                    tin[u] = low[u] = ++timer;
                    par[u] = v;
                    top[u] = root;
                    stack[size++] = u;
                } else if (tin[u] < low[v]) low[v] = tin[u];
            } else {
                size--;
                int p = par[v];
                if (!p) continue;
                under[p] += under[v];
                if (low[v] < low[p]) low[p] = low[v];
                if (low[v] >= tin[p] && under[v]) {
                    parts[p]++;
                    cut[p] += under[v];
                }
            }
        }
    }
    int count = 0;
    for (int v = 1; v <= n; v++) {
        int rest = under[top[v]] - mark[v] - cut[v];
        if (parts[v] + (rest > 0) >= 2) found[count++] = v;
    }
    free(head); free(nxt); free(to); free(tin); free(low); free(par);
    free(top); free(mark); free(under); free(parts); free(cut); free(stack);
    return count;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* clinic = (char*)malloc(n + 2);
    scanf("%s", clinic);
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* found = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int count = splitting_villages(n, m, clinic, a, b, found);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%s%d", i ? " " : "", found[i]);
    if (count) printf("\n");
    free(clinic); free(a); free(b); free(found);
    return 0;
}

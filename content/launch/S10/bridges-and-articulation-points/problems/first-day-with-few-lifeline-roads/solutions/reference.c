#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int top_of(int* group, int x) {
    while (group[x] != x) x = group[x] = group[group[x]];
    return x;
}

/* Old road i joins a[i] and b[i], planned road j joins c[j] and d[j]. Returns the day, 0 or -1. */
int few_lifelines_day(int n, int m, int q, int k, const int* a, const int* b, const int* c, const int* d) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* dep = (int*)calloc(n + 1, sizeof(int));
    int* via = (int*)malloc((n + 1) * sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int* group = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 0; v <= n; v++) {
        head[v] = via[v] = -1;
        group[v] = v;
    }
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    int size = 0, timer = 1;
    stack[size++] = 1;
    tin[1] = low[1] = 1;
    while (size > 0) {
        int v = stack[size - 1];
        int e = head[v];
        if (e >= 0) {
            head[v] = nxt[e];
            if (e == (via[v] ^ 1)) continue;
            int u = to[e];
            if (!tin[u]) {
                tin[u] = low[u] = ++timer;
                par[u] = v;
                via[u] = e;
                dep[u] = dep[v] + 1;
                stack[size++] = u;
            } else if (tin[u] < low[v]) low[v] = tin[u];
        } else {
            size--;
            if (par[v] && low[v] < low[par[v]]) low[par[v]] = low[v];
        }
    }
    int lifelines = 0, answer = -1;
    for (int v = 2; v <= n; v++) {
        if (low[v] > tin[par[v]]) lifelines++;
        else group[v] = par[v];
    }
    if (lifelines <= k) answer = 0;
    for (int day = 0; day < q && answer < 0; day++) {
        int x = top_of(group, c[day]), y = top_of(group, d[day]);
        while (x != y) {
            if (dep[x] < dep[y]) {
                int t = x;
                x = y;
                y = t;
            }
            group[x] = par[x];
            lifelines--;
            x = top_of(group, x);
        }
        if (lifelines <= k) answer = day + 1;
    }
    free(head); free(nxt); free(to); free(tin); free(low); free(par); free(dep); free(via); free(stack); free(group);
    return answer;
}

int main(void) {
    int n, m, q, k;
    if (scanf("%d %d %d %d", &n, &m, &q, &k) != 4) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* c = (int*)malloc((q + 1) * sizeof(int));
    int* d = (int*)malloc((q + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &c[i], &d[i]);
    printf("%d\n", few_lifelines_day(n, m, q, k, a, b, c, d));
    free(a); free(b); free(c); free(d);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road i + 1 joins a[i] and b[i]. Writes the compulsory road numbers in walking order into found
   and returns how many; if t cannot be reached, writes -1 into found[0] and returns 1. */
int must_cross(int n, int m, int s, int t, const int* a, const int* b, int* found) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* via = (int*)malloc((n + 1) * sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = via[v] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    int top = 0, timer = 1, count = 0;
    stack[top++] = s;
    tin[s] = low[s] = 1;
    while (top > 0) {
        int v = stack[top - 1];
        int e = head[v];
        if (e >= 0) {
            head[v] = nxt[e];
            if (e == (via[v] ^ 1)) continue;
            int u = to[e];
            if (!tin[u]) {
                tin[u] = low[u] = ++timer;
                par[u] = v;
                via[u] = e;
                stack[top++] = u;
            } else if (tin[u] < low[v]) low[v] = tin[u];
        } else {
            top--;
            if (par[v] && low[v] < low[par[v]]) low[par[v]] = low[v];
        }
    }
    if (!tin[t]) {
        found[0] = -1;
        count = 1;
    } else {
        for (int v = t; v != s; v = par[v])
            if (low[v] > tin[par[v]]) found[count++] = via[v] / 2 + 1;
        for (int i = 0, j = count - 1; i < j; i++, j--) {
            int x = found[i];
            found[i] = found[j];
            found[j] = x;
        }
    }
    free(head); free(nxt); free(to); free(tin); free(low); free(par); free(via); free(stack);
    return count;
}

int main(void) {
    int n, m, s, t;
    if (scanf("%d %d %d %d", &n, &m, &s, &t) != 4) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* found = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int count = must_cross(n, m, s, t, a, b, found);
    if (count == 1 && found[0] == -1) printf("-1\n");
    else {
        printf("%d\n", count);
        for (int i = 0; i < count; i++) printf("%s%d", i ? " " : "", found[i]);
        if (count) printf("\n");
    }
    free(a); free(b); free(found);
    return 0;
}

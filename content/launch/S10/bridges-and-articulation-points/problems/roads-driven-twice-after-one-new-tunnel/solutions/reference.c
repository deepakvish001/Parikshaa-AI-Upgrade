#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *par, *top_of, *level, *weight;

static int dist(int a, int b) {
    int i = a, j = b;
    while (top_of[i] != top_of[j]) {
        if (level[top_of[i]] < level[top_of[j]]) {
            int t = i;
            i = j;
            j = t;
        }
        i = par[top_of[i]];
    }
    int meet = level[i] < level[j] ? i : j;
    return weight[a] + weight[b] - 2 * weight[meet];
}

/* Road i joins u[i] and v[i]; plan k is plans[4k .. 4k+3] = a, b, x, y. Writes one number a plan into answers. */
void doubled_roads(int n, int m, int q, const int* eu, const int* ev, const int* plans, int* answers) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* via = (int*)malloc((n + 1) * sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int* sub = (int*)malloc((n + 1) * sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    par = (int*)calloc(n + 1, sizeof(int));
    top_of = (int*)calloc(n + 1, sizeof(int));
    level = (int*)calloc(n + 1, sizeof(int));
    weight = (int*)calloc(n + 1, sizeof(int));
    for (int v = 0; v <= n; v++) {
        head[v] = via[v] = -1;
        sub[v] = 1;
    }
    for (int i = 0; i < m; i++) {
        to[2 * i] = ev[i]; nxt[2 * i] = head[eu[i]]; head[eu[i]] = 2 * i;
        to[2 * i + 1] = eu[i]; nxt[2 * i + 1] = head[ev[i]]; head[ev[i]] = 2 * i + 1;
    }
    int size = 0, seen = 1;
    order[0] = 1;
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
                order[seen++] = u;
                tin[u] = low[u] = seen;
                par[u] = v;
                via[u] = e;
                stack[size++] = u;
            } else if (tin[u] < low[v]) low[v] = tin[u];
        } else {
            size--;
            int p = par[v];
            if (p && low[v] < low[p]) low[p] = low[v];
        }
    }
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], p = par[v];
        sub[p] += sub[v];
        if (!heavy[p] || sub[v] > sub[heavy[p]]) heavy[p] = v;
    }
    top_of[1] = 1;
    for (int i = 1; i < n; i++) {
        int v = order[i], p = par[v];
        top_of[v] = heavy[p] == v ? top_of[p] : v;
        level[v] = level[p] + 1;
        weight[v] = weight[p] + (low[v] > tin[p]);
    }
    for (int k = 0; k < q; k++) {
        int a = plans[4 * k], b = plans[4 * k + 1], x = plans[4 * k + 2], y = plans[4 * k + 3];
        int along = dist(a, b);
        int both = along + dist(x, y);
        int first = dist(a, x) + dist(b, y), second = dist(a, y) + dist(b, x);
        int shared = (both - (first < second ? first : second)) / 2;
        answers[k] = along - (shared > 0 ? shared : 0);
    }
    free(head); free(nxt); free(to); free(tin); free(low); free(via); free(order); free(stack);
    free(sub); free(heavy); free(par); free(top_of); free(level); free(weight);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* eu = (int*)malloc((m + 1) * sizeof(int));
    int* ev = (int*)malloc((m + 1) * sizeof(int));
    int* plans = (int*)malloc((4 * q + 1) * sizeof(int));
    int* answers = (int*)malloc((q + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    for (int i = 0; i < 4 * q; i++) scanf("%d", &plans[i]);
    doubled_roads(n, m, q, eu, ev, plans, answers);
    for (int k = 0; k < q; k++) printf("%d\n", answers[k]);
    free(eu); free(ev); free(plans); free(answers);
    return 0;
}

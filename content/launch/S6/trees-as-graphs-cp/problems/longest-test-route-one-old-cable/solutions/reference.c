#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fills order (from the root), par and up (value of the edge to the parent). */
static void root_tree(int n, int root, const int* u, const int* v, const int* w, int* order, int* par, int* up) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* val = (int*)malloc(2 * n * sizeof(int));
    int m = 0;
    for (int i = 0; i <= n; i++) head[i] = -1, par[i] = 0, up[i] = 0;
    for (int i = 0; i < n - 1; i++) {
        int c = w ? w[i] : 1;
        to[m] = v[i]; val[m] = c; nxt[m] = head[u[i]]; head[u[i]] = m++;
        to[m] = u[i]; val[m] = c; nxt[m] = head[v[i]]; head[v[i]] = m++;
    }
    int tail = 1;
    order[0] = root;
    for (int h = 0; h < tail; h++) {
        int x = order[h];
        for (int e = head[x]; e >= 0; e = nxt[e]) {
            int y = to[e];
            if (y != par[x]) {
                par[y] = x;
                up[y] = val[e];
                order[tail++] = y;
            }
        }
    }
    free(head);
    free(nxt);
    free(to);
    free(val);
}

static int bigger(int a, int b) { return a > b ? a : b; }

int longest_test(int n, const int* u, const int* v, const int* w, const int* old) {
    int* code = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* par = (int*)malloc((n + 1) * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* none = (int*)calloc(n + 1, sizeof(int));
    int* one = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n - 1; i++) code[i] = 2 * w[i] + old[i];
    root_tree(n, 1, u, v, code, order, par, up);
    int best = 0;
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = par[x];
        int length = up[x] / 2;
        int a = 0, b = none[x] + length;
        if (up[x] % 2 == 0) {
            a = b;
            b = one[x] + length;
        }
        best = bigger(bigger(best, one[p] + a), bigger(none[p] + b, bigger(b, one[p])));
        none[p] = bigger(none[p], a);
        one[p] = bigger(one[p], bigger(a, b));
    }
    best = bigger(best, one[1]);
    free(code);
    free(order);
    free(par);
    free(up);
    free(none);
    free(one);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    int* old = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d %d", &u[i], &v[i], &w[i], &old[i]);
    printf("%d\n", longest_test(n, u, v, w, old));
    return 0;
}

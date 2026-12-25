#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Arrays use places 1..n. Writes the outline into out (room for n) and returns its length. */
int tree_outline(int n, const int* val, const int* lc, const int* rc, int* out) {
    int len = 0;
    out[len++] = val[1];
    if (!lc[1] && !rc[1]) return len;
    for (int v = lc[1]; v && (lc[v] || rc[v]); v = lc[v] ? lc[v] : rc[v]) out[len++] = val[v];
    int* st = (int*)malloc((size_t)(n + 2) * sizeof(int));
    int top = 0;
    st[top++] = 1;
    while (top > 0) {
        int v = st[--top];
        if (!lc[v] && !rc[v]) {
            out[len++] = val[v];
            continue;
        }
        if (rc[v]) st[top++] = rc[v];
        if (lc[v]) st[top++] = lc[v];
    }
    int m = 0;
    for (int v = rc[1]; v && (lc[v] || rc[v]); v = rc[v] ? rc[v] : lc[v]) st[m++] = val[v];
    while (m > 0) out[len++] = st[--m];
    free(st);
    return len;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc((size_t)n + 1, sizeof(int));
    int* lc = (int*)calloc((size_t)n + 1, sizeof(int));
    int* rc = (int*)calloc((size_t)n + 1, sizeof(int));
    int* out = (int*)calloc((size_t)n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        if (scanf("%d %d %d", &val[i], &lc[i], &rc[i]) != 3) return 0;
    }
    int len = tree_outline(n, val, lc, rc, out);
    for (int i = 0; i < len; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}

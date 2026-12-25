#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void add_at(int* tree, int n, int i, int v) {
    for (; i <= n; i += i & -i) tree[i] += v;
}
/* a[0] is hour 1; question k is (ql[k], qr[k]). Write its count to out[k]. */
void steady_callers(int n, const int* a, int q, const int* ql, const int* qr, int* out) {
    int* tree = calloc(n + 1, sizeof(int));
    int* last = calloc(n + 1, sizeof(int));
    int* before = calloc(n + 1, sizeof(int));
    int* low = calloc(n + 1, sizeof(int));
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc(q * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int k = 0; k < q; k++) {
        nxt[k] = head[qr[k]];
        head[qr[k]] = k;
    }
    for (int r = 1; r <= n; r++) {
        int c = a[r - 1], p = last[c];
        if (p) {
            add_at(tree, n, low[c] + 1, -1);
            add_at(tree, n, p + 1, 1);
            if (before[c] && r - p != p - before[c]) low[c] = before[c];
        }
        add_at(tree, n, low[c] + 1, 1);
        add_at(tree, n, r + 1, -1);
        before[c] = p;
        last[c] = r;
        for (int k = head[r]; k >= 0; k = nxt[k]) {
            int total = 0;
            for (int i = ql[k]; i > 0; i &= i - 1) total += tree[i];
            out[k] = total;
        }
    }
    free(tree);
    free(last);
    free(before);
    free(low);
    free(head);
    free(nxt);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int* ql = malloc(q * sizeof(int));
    int* qr = malloc(q * sizeof(int));
    int* out = malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &ql[k], &qr[k]);
    steady_callers(n, a, q, ql, qr, out);
    for (int k = 0; k < q; k++) printf("%d\n", out[k]);
    return 0;
}

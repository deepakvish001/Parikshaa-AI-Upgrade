#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* boss[i] is the boss of agent i (boss[1] = 0); limit[i] is agent i's limit.
   Request i is (a[i], b[i], x[i]); write its answer into answers[i]. */
void lowest_signers(int n, const int* boss, const int* limit, int q, const int* a, const int* b, const int* x, int* answers) {
    enum { LOG = 16 };
    int* up = (int*)malloc(sizeof(int) * LOG * (n + 1));
    int* best = (int*)malloc(sizeof(int) * LOG * (n + 1));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int w = n + 1;
    for (int v = 0; v <= n; v++) {
        up[v] = boss[v];
        best[v] = v == 0 ? 2000000000 : limit[v];
    }
    for (int j = 1; j < LOG; j++) {
        for (int v = 0; v <= n; v++) {
            int mid = up[(j - 1) * w + v];
            int l = best[(j - 1) * w + v], r = best[(j - 1) * w + mid];
            up[j * w + v] = up[(j - 1) * w + mid];
            best[j * w + v] = l > r ? l : r;
        }
    }
    for (int v = 2; v <= n; v++) depth[v] = depth[boss[v]] + 1;
    for (int i = 0; i < q; i++) {
        int p = a[i], s = b[i];
        if (depth[p] < depth[s]) {
            int t = p;
            p = s;
            s = t;
        }
        int gap = depth[p] - depth[s];
        for (int j = 0; j < LOG; j++)
            if (gap >> j & 1) p = up[j * w + p];
        if (p != s) {
            for (int j = LOG - 1; j >= 0; j--)
                if (up[j * w + p] != up[j * w + s]) {
                    p = up[j * w + p];
                    s = up[j * w + s];
                }
            p = up[p];
        }
        for (int j = LOG - 1; j >= 0; j--)
            if (best[j * w + p] < x[i]) p = up[j * w + p];
        answers[i] = p ? p : -1;
    }
    free(up);
    free(best);
    free(depth);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* limit = (int*)calloc(n + 1, sizeof(int));
    int* boss = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &limit[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &boss[i]);
    int* a = (int*)malloc(sizeof(int) * q);
    int* b = (int*)malloc(sizeof(int) * q);
    int* x = (int*)malloc(sizeof(int) * q);
    int* answers = (int*)malloc(sizeof(int) * q);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &a[i], &b[i], &x[i]);
    lowest_signers(n, boss, limit, q, a, b, x, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(limit);
    free(boss);
    free(a);
    free(b);
    free(x);
    free(answers);
    return 0;
}

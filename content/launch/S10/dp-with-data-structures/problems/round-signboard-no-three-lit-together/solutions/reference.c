#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOW (-(1LL << 60))
static long long tree[1 << 16][9];
static void set_leaf(int node, long long x) {
    long long row[9] = {0, x, LOW, 0, LOW, x, 0, LOW, LOW};
    memcpy(tree[node], row, sizeof(row));
}
static void join(int node) {
    const long long* s = tree[2 * node];
    const long long* t = tree[2 * node + 1];
    for (int i = 0; i < 9; i += 3)
        for (int j = 0; j < 3; j++) {
            long long best = s[i] + t[j];
            if (s[i + 1] + t[3 + j] > best) best = s[i + 1] + t[3 + j];
            if (s[i + 2] + t[6 + j] > best) best = s[i + 2] + t[6 + j];
            tree[node][i + j] = best;
        }
}
/* a is 0-based; change j sets panel p[j] (1-based) to w[j]. Writes q answers into answers. */
void best_earnings(int n, const int* a, int q, const int* p, const int* w, long long* answers) {
    int size = 1;
    while (size < n) size *= 2;
    for (int node = 0; node < 2 * size; node++)
        for (int k = 0; k < 9; k++) tree[node][k] = k % 4 == 0 ? 0 : LOW;
    for (int i = 0; i < n; i++) set_leaf(size + i, a[i]);
    for (int node = size - 1; node > 0; node--) join(node);
    for (int j = 0; j < q; j++) {
        int node = size + p[j] - 1;
        set_leaf(node, w[j]);
        for (node >>= 1; node; node >>= 1) join(node);
        long long best = tree[1][0];
        if (tree[1][4] > best) best = tree[1][4];
        if (tree[1][8] > best) best = tree[1][8];
        answers[j] = best;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(q * sizeof(int));
    int* w = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &p[j], &w[j]);
    best_earnings(n, a, q, p, w, answers);
    for (int j = 0; j < q; j++) printf("%lld\n", answers[j]);
    free(a);
    free(p);
    free(w);
    free(answers);
    return 0;
}

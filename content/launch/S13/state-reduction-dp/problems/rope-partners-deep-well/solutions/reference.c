#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define INF 1000000000000000LL

/* at[a][b]: cheapest extra cost; a: the gap before the part is taken, b: its last gap is taken */
typedef struct {
    long long at[2][2];
} Part;

static Part glue(const Part* left, const Part* right) {
    Part both;
    for (int a = 0; a < 2; a++)
        for (int b = 0; b < 2; b++) {
            long long closed = left->at[a][0] + right->at[0][b], taken = left->at[a][1] + right->at[1][b];
            long long low = closed < taken ? closed : taken;
            both.at[a][b] = low < INF ? low : INF;
        }
    return both;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* depth[1..n]; change j names x[j] and y[j]. Writes the q answers into bills. */
void rope_bills(int n, const int* depth, int q, const int* x, const int* y, long long* bills) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    int* pair = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) order[i - 1] = depth[i] * 100000LL + i;
    qsort(order, n, sizeof(long long), by_value);
    int half = n / 2, size = 1;
    while (size < half) size *= 2;
    Part* tree = (Part*)malloc(2 * size * sizeof(Part));
    char* broken = (char*)calloc(half, 1);
    long long base = 0;
    for (int i = 0; i < n; i++) {
        pair[order[i] % 100000] = i / 2;
        if (i % 2 == 1) base += order[i] / 100000;
    }
    for (int t = 0; t < size; t++) {
        long long gap = t + 1 < half ? order[2 * t + 2] / 100000 - order[2 * t + 1] / 100000 : INF;
        Part leaf = {{{0, gap}, {t < half ? 0 : INF, t < half ? gap : 0}}};
        tree[size + t] = leaf;
    }
    for (int v = size - 1; v >= 1; v--) tree[v] = glue(&tree[2 * v], &tree[2 * v + 1]);
    for (int j = 0; j < q; j++) {
        int t = pair[x[j]];
        if (pair[y[j]] == t) {
            broken[t] = !broken[t];
            tree[size + t].at[0][0] = broken[t] ? INF : 0;
            for (int v = (size + t) / 2; v >= 1; v /= 2) tree[v] = glue(&tree[2 * v], &tree[2 * v + 1]);
        }
        long long extra = tree[1].at[0][0];
        bills[j] = extra < INF ? base + extra : -1;
    }
    free(order);
    free(pair);
    free(tree);
    free(broken);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    int* y = (int*)malloc(q * sizeof(int));
    long long* bills = (long long*)malloc(q * sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%d", &depth[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &x[j], &y[j]);
    rope_bills(n, depth, q, x, y, bills);
    for (int j = 0; j < q; j++) printf("%lld\n", bills[j]);
    free(depth);
    free(x);
    free(y);
    free(bills);
    return 0;
}

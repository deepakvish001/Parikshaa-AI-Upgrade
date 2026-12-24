#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long larger(long long a, long long b) { return a > b ? a : b; }

/* parent[i] for i = 2..n, bricks[i] for i = 1..n. */
long long most_bricks(int n, const int* parent, const int* bricks) {
    long long* off = (long long*)calloc(n + 1, sizeof(long long));
    long long* alone = (long long*)malloc((n + 1) * sizeof(long long));
    long long* pair = (long long*)malloc((n + 1) * sizeof(long long));
    for (int v = 1; v <= n; v++) {
        alone[v] = bricks[v];
        pair[v] = -1000000000000LL;
    }
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        off[p] += larger(off[v], larger(alone[v], pair[v]));
        pair[p] = larger(pair[p] + off[v], alone[p] + alone[v]);
        alone[p] += off[v];
    }
    long long best = larger(off[1], larger(alone[1], pair[1]));
    free(off);
    free(alone);
    free(pair);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* bricks = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &bricks[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%lld\n", most_bricks(n, parent, bricks));
    free(bricks);
    free(parent);
    return 0;
}

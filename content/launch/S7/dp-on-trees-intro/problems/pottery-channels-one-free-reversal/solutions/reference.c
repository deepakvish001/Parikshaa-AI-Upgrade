#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger(int a, int b) { return a > b ? a : b; }

/* parent[i], up[i], cost[i] for i = 2..n. Returns the shed and writes the amount. */
int clay_shed(int n, const int* parent, const int* up, const int* cost, long long* amount) {
    int* sub = (int*)calloc(n + 1, sizeof(int));
    int* one = (int*)calloc(n + 1, sizeof(int));
    int* two = (int*)calloc(n + 1, sizeof(int));
    int* side = (int*)calloc(n + 1, sizeof(int));
    int* path = (int*)calloc(n + 1, sizeof(int));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        int branch = larger(sub[v], up[v] ? cost[v] : 0);
        if (branch > one[p]) {
            two[p] = one[p];
            one[p] = branch;
        } else if (branch > two[p]) {
            two[p] = branch;
        }
        sub[p] = one[p];
        total[1] += up[v] ? cost[v] : 0;
    }
    int best = 1;
    long long pay = total[1] - sub[1];
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        total[v] = total[p] + (up[v] ? -cost[v] : cost[v]);
        int branch = larger(sub[v], up[v] ? cost[v] : 0);
        side[v] = larger(side[p], branch == one[p] ? two[p] : one[p]);
        path[v] = larger(path[p], up[v] ? 0 : cost[v]);
        long long now = total[v] - larger(side[v], larger(path[v], sub[v]));
        if (now < pay) {
            pay = now;
            best = v;
        }
    }
    free(sub);
    free(one);
    free(two);
    free(side);
    free(path);
    free(total);
    *amount = pay;
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* cost = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &cost[i]);
    long long amount;
    int shed = clay_shed(n, parent, up, cost, &amount);
    printf("%d %lld\n", shed, amount);
    free(parent);
    free(up);
    free(cost);
    return 0;
}

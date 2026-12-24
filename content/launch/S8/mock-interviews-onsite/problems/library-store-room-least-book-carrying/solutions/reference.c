#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Arrays are 1-indexed. Returns the chosen branch and writes its cost. */
int best_branch(int n, const int* crates, const int* parent, const int* length, long long* best_cost) {
    long long* far = (long long*)calloc(n + 1, sizeof(long long));
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    long long* sub = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 1; v <= n; v++) sub[v] = crates[v];
    for (int v = 2; v <= n; v++) {
        far[v] = far[parent[v]] + length[v];
        cost[1] += crates[v] * far[v];
    }
    for (int v = n; v >= 2; v--) sub[parent[v]] += sub[v];
    int best = 1;
    for (int v = 2; v <= n; v++) {
        cost[v] = cost[parent[v]] + length[v] * (sub[1] - 2 * sub[v]);
        if (cost[v] < cost[best]) best = v;
    }
    *best_cost = cost[best];
    free(far);
    free(cost);
    free(sub);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* crates = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* length = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &crates[i]);
    for (int i = 2; i <= n; i++) scanf("%d %d", &parent[i], &length[i]);
    long long cost;
    int branch = best_branch(n, crates, parent, length, &cost);
    printf("%d %lld\n", branch, cost);
    return 0;
}

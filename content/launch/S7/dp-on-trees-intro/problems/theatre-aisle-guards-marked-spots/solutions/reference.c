#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long smaller(long long a, long long b) { return a < b ? a : b; }

/* parent[i] for i = 2..n; cost[i], need[i] for i = 1..n. */
long long guard_cost(int n, const int* parent, const int* cost, const int* need) {
    const long long far = 1000000000000000LL;
    long long* here = (long long*)malloc((n + 1) * sizeof(long long));
    long long* below = (long long*)malloc((n + 1) * sizeof(long long));
    long long* none = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 1; v <= n; v++) {
        here[v] = cost[v];
        below[v] = far;
    }
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        long long relies = need[v] ? far : none[v];
        here[p] += smaller(here[v], smaller(below[v], none[v]));
        below[p] = smaller(below[p] + smaller(here[v], smaller(below[v], relies)), none[p] + here[v]);
        none[p] = smaller(far, none[p] + smaller(below[v], relies)); /* stays at far: many children would overflow */
    }
    long long best = smaller(here[1], below[1]);
    if (!need[1]) best = smaller(best, none[1]);
    free(here);
    free(below);
    free(none);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* cost = (int*)calloc(n + 1, sizeof(int));
    int* need = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &cost[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &need[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%lld\n", guard_cost(n, parent, cost, need));
    free(cost);
    free(need);
    free(parent);
    return 0;
}

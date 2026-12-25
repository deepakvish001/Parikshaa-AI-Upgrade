#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* to[i] and cost[i] for i = 1..n. Writes the number of pulses and returns the total cost. */
long long cheapest_pulses(int n, const int* to, const int* cost, int* pulses) {
    char* fed = (char*)calloc(n + 1, 1);
    char* seen = (char*)calloc(n + 1, 1);
    for (int i = 1; i <= n; i++) fed[to[i]] = 1;
    int used = 0;
    long long total = 0;
    for (int start = 1; start <= n; start++) {
        if (fed[start]) continue;
        used++;
        total += cost[start];
        for (int x = start; !seen[x]; x = to[x]) seen[x] = 1;
    }
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int cheapest = cost[start];
        for (int x = start; !seen[x]; x = to[x]) {
            seen[x] = 1;
            if (cost[x] < cheapest) cheapest = cost[x];
        }
        used++;
        total += cheapest;
    }
    free(fed);
    free(seen);
    *pulses = used;
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    int* cost = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &cost[i]);
    int pulses;
    long long total = cheapest_pulses(n, to, cost, &pulses);
    printf("%d %lld\n", pulses, total);
    free(to);
    free(cost);
    return 0;
}

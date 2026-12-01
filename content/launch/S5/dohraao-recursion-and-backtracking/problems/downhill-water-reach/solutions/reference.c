#include <stdio.h>
#include <stdlib.h>

/* Iterative on purpose: the pipe tree can be 10^5 tanks deep. We list the tanks so that every
   tank comes after its parent (breadth-first), then walk that list backwards, so every tank's
   children are finished before the tank itself. */
void water_reach(int n, const int *parent, long long *best, long long *total) {
    int *head = malloc(sizeof(int) * (n + 1));
    int *next = malloc(sizeof(int) * (n + 1));
    int *order = malloc(sizeof(int) * n);
    long long *reach = malloc(sizeof(long long) * (n + 1));
    long long *downhill = calloc(n + 1, sizeof(long long));
    int root = 0;
    for (int v = 0; v <= n; v++) head[v] = 0;
    for (int v = n; v >= 1; v--) {
        if (parent[v] == 0) root = v;
        else {
            next[v] = head[parent[v]];
            head[parent[v]] = v;
        }
    }
    int len = 0;
    order[len++] = root;
    for (int i = 0; i < len; i++)
        for (int c = head[order[i]]; c != 0; c = next[c]) order[len++] = c;
    *best = 0;
    *total = 0;
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        reach[v] = 1 + downhill[v];
        if (parent[v] != 0 && v > parent[v]) downhill[parent[v]] += reach[v];
        if (reach[v] > *best) *best = reach[v];
        *total += reach[v];
    }
    free(head);
    free(next);
    free(order);
    free(reach);
    free(downhill);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *parent = malloc(sizeof(int) * (n + 1));
    for (int v = 1; v <= n; v++) scanf("%d", &parent[v]);
    long long best, total;
    water_reach(n, parent, &best, &total);
    printf("%lld %lld\n", best, total);
    free(parent);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_watch(int n, const int* cost) {
    long long before = 0, last = 0;
    for (int i = 0; i < n; i++) {
        long long now = cost[i] + (before < last ? before : last);
        before = last;
        last = now;
    }
    return before < last ? before : last;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* cost = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cost[i]);
    printf("%lld\n", cheapest_watch(n, cost));
    free(cost);
    return 0;
}

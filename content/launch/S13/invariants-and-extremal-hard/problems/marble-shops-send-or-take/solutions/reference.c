#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long level; int cost; } Shop;

static int by_level(const void* x, const void* y) {
    long long a = ((const Shop*)x)->level, b = ((const Shop*)y)->level;
    return (a > b) - (a < b);
}

/* All arrays use indexes 1..n. Returns the smallest cost, or -1. */
long long cheapest_moves(int n, const int* p, const int* have, const int* want, const int* cost) {
    long long* extra = (long long*)calloc(n + 1, sizeof(long long));
    Shop* shop = (Shop*)calloc(n + 1, sizeof(Shop));
    long long total = 0, seen = 0, shift = 0, answer = 0;
    for (int v = 1; v <= n; v++) extra[v] = have[v] - want[v];
    for (int v = n; v > 1; v--) extra[p[v]] += extra[v];
    if (extra[1] != 0) {
        answer = -1;
    } else {
        for (int v = 1; v <= n; v++) {
            if (v > 1) shop[v].level = shop[p[v]].level + extra[v];
            shop[v].cost = cost[v];
            total += cost[v];
        }
        qsort(shop + 1, n, sizeof(Shop), by_level);
        for (int i = 1; i <= n; i++) {
            seen += shop[i].cost;
            if (2 * seen >= total) {
                shift = shop[i].level;
                break;
            }
        }
        for (int i = 1; i <= n; i++) answer += shop[i].cost * llabs(shop[i].level - shift);
    }
    free(extra);
    free(shop);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* all = (int*)calloc(4 * (n + 1), sizeof(int));
    int *p = all, *have = all + n + 1, *want = have + n + 1, *cost = want + n + 1;
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &have[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &want[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &cost[i]);
    printf("%lld\n", cheapest_moves(n, p, have, want, cost));
    free(all);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int money, minutes; } Stop;
static int by_ratio(const void* x, const void* y) {
    const Stop* a = (const Stop*)x;
    const Stop* b = (const Stop*)y;
    int left = a->money * b->minutes, right = b->money * a->minutes;
    return (left > right) - (left < right);
}

/* Return the smallest premium for serving at least goal lakh. */
long long cheapest_premium(int n, int goal, const int* a, const int* t) {
    static Stop stops[205];
    static long long cost[20005];
    int sum = 0;
    for (int i = 0; i < n; i++) {
        stops[i].money = a[i];
        stops[i].minutes = t[i];
        sum += a[i];
    }
    qsort(stops, n, sizeof(Stop), by_ratio);
    for (int m = 0; m <= sum; m++) cost[m] = 1LL << 60;
    cost[0] = 0;
    int total = 0;
    for (int i = 0; i < n; i++) {
        int money = stops[i].money, minutes = stops[i].minutes;
        total += money;
        for (int m = total; m >= money; m--) {
            long long with = cost[m - money] + (long long)minutes * m;
            if (with < cost[m]) cost[m] = with;
        }
    }
    long long best = 1LL << 60;
    for (int m = goal; m <= sum; m++)
        if (cost[m] < best) best = cost[m];
    return best;
}

int main(void) {
    int n, goal;
    if (scanf("%d %d", &n, &goal) != 2) return 0;
    int a[205], t[205];
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &t[i]);
    printf("%lld\n", cheapest_premium(n, goal, a, t));
    return 0;
}

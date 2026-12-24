#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* fee[i] is the fee of stop i, for i = 1..n; fee[0] is 0. */
long long cheapest_trip(int n, int a, int b, const int* fee) {
    const long long big = 1000000000000000000LL;
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        cost[i] = big;
        long long best = big;
        if (i >= a) best = cost[i - a];
        if (i >= b && cost[i - b] < best) best = cost[i - b];
        if (best < big) cost[i] = best + fee[i];
    }
    long long answer = cost[n] < big ? cost[n] : -1;
    free(cost);
    return answer;
}

int main(void) {
    int n, a, b;
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    int* fee = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &fee[i]);
    printf("%lld\n", cheapest_trip(n, a, b, fee));
    free(fee);
    return 0;
}

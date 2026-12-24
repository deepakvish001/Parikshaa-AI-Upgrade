#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* fee[i] is the fee of halt i, for i = 1..n; fee[0] is 0. */
long long cheapest_yatra(int n, const int* fee) {
    const long long big = 1000000000000000000LL;
    long long (*cost)[3] = calloc(n + 1, sizeof(*cost));
    for (int i = 1; i <= n; i++) {
        for (int d = 0; d < 3; d++) {
            int j = i - d - 1;
            cost[i][d] = big;
            if (j >= 0) {
                long long x = cost[j][(d + 1) % 3], y = cost[j][(d + 2) % 3];
                cost[i][d] = fee[i] + (x < y ? x : y);
            }
        }
    }
    long long answer = cost[n][0];
    if (cost[n][1] < answer) answer = cost[n][1];
    if (cost[n][2] < answer) answer = cost[n][2];
    free(cost);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* fee = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &fee[i]);
    printf("%lld\n", cheapest_yatra(n, fee));
    free(fee);
    return 0;
}

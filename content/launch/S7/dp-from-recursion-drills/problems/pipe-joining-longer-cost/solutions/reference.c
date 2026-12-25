#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long least_labour(int n, const int* len) {
    static long long total[205], cost[205][205];
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + len[i];
    for (int size = 2; size <= n; size++) {
        for (int i = 0; i + size <= n; i++) {
            int j = i + size - 1;
            long long best = -1;
            for (int k = i; k < j; k++) {
                long long left = total[k + 1] - total[i], right = total[j + 1] - total[k + 1];
                long long value = cost[i][k] + cost[k + 1][j] + (left > right ? left : right);
                if (best < 0 || value < best) best = value;
            }
            cost[i][j] = best;
        }
    }
    return cost[0][n - 1];
}

int main(void) {
    int n, len[205];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &len[i]);
    printf("%lld\n", least_labour(n, len));
    return 0;
}

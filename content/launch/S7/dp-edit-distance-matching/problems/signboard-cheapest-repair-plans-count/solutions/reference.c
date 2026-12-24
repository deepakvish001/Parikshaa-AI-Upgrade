#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* writes the number of cheapest plans and returns the cost */
int repair_plans(const char* a, const char* b, int* plans) {
    const long long mod = 1000000007;
    int n = strlen(a), m = strlen(b);
    static int cost[1005];
    static long long ways[1005];
    for (int j = 0; j <= m; j++) {
        cost[j] = j;
        ways[j] = 1;
    }
    for (int i = 1; i <= n; i++) {
        int dc = cost[0];
        long long dw = ways[0];
        cost[0] = i;
        for (int j = 1; j <= m; j++) {
            int uc = cost[j];
            long long uw = ways[j];
            int best = dc + (a[i - 1] != b[j - 1]);
            long long total = dw;
            if (uc + 1 < best) best = uc + 1, total = uw;
            else if (uc + 1 == best) total += uw;
            int left = cost[j - 1] + 1;
            if (left < best) best = left, total = ways[j - 1];
            else if (left == best) total += ways[j - 1];
            cost[j] = best;
            ways[j] = total % mod;
            dc = uc;
            dw = uw;
        }
    }
    *plans = (int)ways[m];
    return cost[m];
}

static char first[1005], second[1005];

int main(void) {
    if (scanf("%1004s %1004s", first, second) != 2) return 0;
    int plans;
    int cost = repair_plans(first, second, &plans);
    printf("%d %d\n", cost, plans);
    return 0;
}

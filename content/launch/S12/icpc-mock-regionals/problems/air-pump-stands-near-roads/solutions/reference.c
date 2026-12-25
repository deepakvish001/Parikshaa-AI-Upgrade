#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long smaller(long long a, long long b) { return a < b ? a : b; }

long long cheapest_stands(int n, const int* cost, const int* parent) {
    const long long big = 1000000000000000LL;
    static long long under_stand[60005], open_sum[60005], extra[60005], under_near[60005], under_far[60005];
    for (int v = 1; v <= n; v++) extra[v] = big;
    long long answer = 0;
    for (int v = n; v >= 1; v--) {
        long long has = cost[v] + under_stand[v];
        long long by_child = smaller(big, open_sum[v] + extra[v]);
        long long by_parent = under_near[v];
        long long far = smaller(big, under_far[v]);
        answer = smaller(has, smaller(by_child, far));
        if (v == 1) break;
        int p = parent[v];
        under_stand[p] += smaller(has, smaller(by_child, by_parent));
        open_sum[p] += answer;
        extra[p] = smaller(extra[p], has - answer);
        under_near[p] += smaller(by_child, far);
        under_far[p] = smaller(big, under_far[p] + by_child);
    }
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int cost[60005], parent[60005];
    for (int i = 1; i <= n; i++) scanf("%d", &cost[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%lld\n", cheapest_stands(n, cost, parent));
    return 0;
}

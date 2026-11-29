#include <stdio.h>

static long long cost[30000], earn[30000], profit[30000];

/* Fill profit: box i gets the profit of day i (earn - cost, can be negative). */
void build_profit(const long long *cost, const long long *earn, int n, long long *profit) {
    /* TODO: your code here */
}

/* Return the sum of all profits. */
long long total_profit(const long long *profit, int n) {
    /* TODO: your code here */
    return 0;
}

/* Return the index of the largest profit. On a tie, the first such day. */
int best_day_index(const long long *profit, int n) {
    /* TODO: your code here */
    return 0;
}

/* Return the length of the longest run of days in a row with profit > 0. */
int longest_run(const long long *profit, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &cost[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &earn[i]);
    build_profit(cost, earn, n, profit);
    printf("%lld %d %d\n", total_profit(profit, n), best_day_index(profit, n) + 1, longest_run(profit, n));
    return 0;
}

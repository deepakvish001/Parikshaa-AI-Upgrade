#include <stdio.h>

static long long cost[30000], earn[30000], profit[30000];

/* Fill profit: box i gets the profit of day i, which can be negative. */
void build_profit(const long long *cost, const long long *earn, int n, long long *profit) {
    for (int i = 0; i < n; i++) profit[i] = earn[i] - cost[i];
}

long long total_profit(const long long *profit, int n) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += profit[i];
    return total;
}

/* Move only on a strictly bigger profit, so the first of tied days stays. */
int best_day_index(const long long *profit, int n) {
    int best = 0;
    for (int i = 1; i < n; i++)
        if (profit[i] > profit[best]) best = i;
    return best;
}

/* run = profit days in a row ending today. A day with profit 0 or less ends the run. */
int longest_run(const long long *profit, int n) {
    int longest = 0, run = 0;
    for (int i = 0; i < n; i++) {
        if (profit[i] > 0) run++;
        else run = 0;
        if (run > longest) longest = run;
    }
    return longest;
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

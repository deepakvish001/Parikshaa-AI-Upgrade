#include <stdio.h>

static long long a[100000];

/* Return the sum of the days that ended above 0. */
long long total_profit(const long long *a, int n) {
    long long profit = 0;
    /* TODO: your code here */
    return profit;
}

/* Return the sum of the days that ended below 0, as a positive amount. */
long long total_loss(const long long *a, int n) {
    long long loss = 0;
    /* TODO: your code here */
    return loss;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long profit = total_profit(a, n);
    long long loss = total_loss(a, n);
    printf("%lld %lld %lld\n", profit, loss, profit - loss);
    return 0;
}

#include <stdio.h>

static long long a[100000];

/* Add up the days that ended above 0. 10^5 days of 10^9 is 10^14, so the sum is long long. */
long long total_profit(const long long *a, int n) {
    long long profit = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > 0) profit += a[i];
    }
    return profit;
}

/* Add up the days that ended below 0, as positive amounts: a day of -450 is a loss of 450. */
long long total_loss(const long long *a, int n) {
    long long loss = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) loss += -a[i];
    }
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

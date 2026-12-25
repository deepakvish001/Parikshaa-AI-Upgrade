#include <stdio.h>

void weekReport(int *profit, int n, long long *total, int *best, int *bestDay) {
    unsigned int sum = 0;
    *total = 0;
    *best = profit[0];
    *bestDay = 1;
    for (int i = 0; i < n; i++) {
        sum += (unsigned int)profit[i];
        *total = (int)sum;
        if (profit[i] >= *best) {
            *best = profit[i];
            *bestDay = i + 1;
        }
    }
}

int profit[20000];

int main(void) {
    int t;
    long long total = -1;
    int best = -1, bestDay = -1;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%d", &profit[i]) != 1) return 0;
        weekReport(profit, n, &total, &best, &bestDay);
        printf("%lld %d %d\n", total, best, bestDay);
    }
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_profit(const long long* price, int n, int d, long long c) {
    long long best = 0, cheapest = 0;
    for (int j = d; j < n; j++) {
        int i = j - d;
        long long value = price[i] - c * i;
        if (i == 0 || value < cheapest) cheapest = value;
        long long profit = price[j] - c * j - cheapest;
        if (profit > best) best = profit;
    }
    return best;
}

int main(void) {
    int n, d;
    long long c;
    if (scanf("%d %d %lld", &n, &d, &c) != 3) return 0;
    long long* price = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &price[i]);
    printf("%lld\n", best_profit(price, n, d, c));
    free(price);
    return 0;
}

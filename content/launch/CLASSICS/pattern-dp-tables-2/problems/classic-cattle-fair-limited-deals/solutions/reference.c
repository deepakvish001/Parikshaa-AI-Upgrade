#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the largest total profit with at most k deals on n days. */
long long best_profit(int k, const long long* price, int n) {
    if (k > n / 2) k = n / 2;
    long long* freeMoney = (long long*)calloc(k + 1, sizeof(long long));
    long long* hold = (long long*)calloc(k + 1, sizeof(long long));
    for (int j = 0; j <= k; j++) hold[j] = -1000000000000000000LL;
    for (int day = 0; day < n; day++) {
        long long today = price[day];
        for (int j = 1; j <= k; j++) {
            if (freeMoney[j - 1] - today > hold[j]) hold[j] = freeMoney[j - 1] - today;
            if (hold[j] + today > freeMoney[j]) freeMoney[j] = hold[j] + today;
        }
    }
    long long answer = freeMoney[k];
    free(freeMoney);
    free(hold);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* price = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &price[i]);
    printf("%lld\n", best_profit(k, price, n));
    free(price);
    return 0;
}

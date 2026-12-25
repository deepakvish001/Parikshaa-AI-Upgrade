#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long lower(long long a, long long b) { return a < b ? a : b; }

/* Returns the lowest total of the bill. */
long long lowest_bill(int n, const long long* price, long long d) {
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long low = best[i - 1] + price[i - 1];
        if (i >= 2) {
            long long pair = price[i - 2] + price[i - 1] - d;
            low = lower(low, best[i - 2] + (pair > 0 ? pair : 0));
        }
        if (i >= 3) {
            long long a = price[i - 3], b = price[i - 2], c = price[i - 1];
            low = lower(low, best[i - 3] + a + b + c - lower(a, lower(b, c)));
        }
        best[i] = low;
    }
    long long answer = best[n];
    free(best);
    return answer;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long* price = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &price[i]);
    printf("%lld\n", lowest_bill(n, price, d));
    free(price);
    return 0;
}

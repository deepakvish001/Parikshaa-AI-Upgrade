#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Call i is at pole x[i] and pays w[i]. Return the largest earning. */
long long best_earnings(int n, long long u, long long d, const int* x, const int* w) {
    const int size = 100000;
    long long* low = (long long*)malloc((size + 1) * sizeof(long long));
    long long* high = (long long*)malloc((size + 1) * sizeof(long long));
    const long long none = -(1LL << 60);
    for (int j = 0; j <= size; j++) low[j] = high[j] = none;
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        long long a = none, b = none;
        for (int j = x[i]; j; j &= j - 1) if (low[j] > a) a = low[j];
        for (int j = size + 1 - x[i]; j; j &= j - 1) if (high[j] > b) b = high[j];
        long long more = 0;
        if (a - u * x[i] > more) more = a - u * x[i];
        if (b + d * x[i] > more) more = b + d * x[i];
        long long value = w[i] + more;
        if (value > answer) answer = value;
        for (int j = x[i]; j <= size; j += j & -j) if (value + u * x[i] > low[j]) low[j] = value + u * x[i];
        for (int j = size + 1 - x[i]; j <= size; j += j & -j) if (value - d * x[i] > high[j]) high[j] = value - d * x[i];
    }
    free(low);
    free(high);
    return answer;
}

int main(void) {
    int n;
    long long u, d;
    if (scanf("%d %lld %lld", &n, &u, &d) != 3) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &w[i]);
    printf("%lld\n", best_earnings(n, u, d, x, w));
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

/* Returns the smallest total cost. */
long long team_cost(int n, int k, long long fee, const long long* power) {
    long long* a = malloc(n * sizeof(long long));
    long long* dp = calloc(n + 1, sizeof(long long));
    long long* slope = malloc((n + 1) * sizeof(long long));
    long long* base = malloc((n + 1) * sizeof(long long));
    memcpy(a, power, n * sizeof(long long));
    qsort(a, n, sizeof(long long), by_value);
    int head = 0, size = 0;
    for (int i = k; i <= n; i++) {
        int j = i - k;
        if (j == 0 || j >= k) {
            long long m = -2 * a[j], c = dp[j] + a[j] * a[j];
            int use = 1;
            if (size > head && slope[size - 1] == m) {
                if (base[size - 1] <= c) use = 0;
                else size--;
            }
            if (use) {
                while (size - head >= 2) {
                    __int128 left = (__int128)(c - base[size - 2]) * (slope[size - 2] - slope[size - 1]);
                    __int128 right = (__int128)(base[size - 1] - base[size - 2]) * (slope[size - 2] - m);
                    if (left > right) break;
                    size--;
                }
                slope[size] = m;
                base[size++] = c;
            }
        }
        long long x = a[i - 1];
        while (size - head >= 2 && slope[head + 1] * x + base[head + 1] <= slope[head] * x + base[head]) head++;
        dp[i] = fee + x * x + slope[head] * x + base[head];
    }
    long long answer = dp[n];
    free(a);
    free(dp);
    free(slope);
    free(base);
    return answer;
}

int main(void) {
    int n, k;
    long long fee;
    if (scanf("%d %d %lld", &n, &k, &fee) != 3) return 0;
    long long* power = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &power[i]);
    printf("%lld\n", team_cost(n, k, fee, power));
    free(power);
    return 0;
}

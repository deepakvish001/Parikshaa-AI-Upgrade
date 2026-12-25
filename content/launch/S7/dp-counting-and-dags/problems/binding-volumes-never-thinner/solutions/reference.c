#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the pages of chapter i. Returns the splits with non-decreasing volume sizes mod 1000000007. */
int count_splits(int n, const int* p) {
    const long long mod = 1000000007;
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + p[i];
    int* dp = (int*)calloc((size_t)n * (n + 1), sizeof(int));
    for (int i = 1; i <= n; i++) dp[i] = 1;
    for (int j = 1; j < n; j++) {
        int start = j;
        long long run = 0;
        for (int i = j + 1; i <= n; i++) {
            long long limit = 2 * total[j] - total[i];
            while (start > 0 && total[start - 1] >= limit) {
                start--;
                run = (run + dp[start * (n + 1) + j]) % mod;
            }
            dp[j * (n + 1) + i] = (int)run;
        }
    }
    long long answer = 0;
    for (int j = 0; j < n; j++) answer = (answer + dp[j * (n + 1) + n]) % mod;
    free(total);
    free(dp);
    return (int)answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%d\n", count_splits(n, p));
    free(p);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price[1..k], rock[1..n-1]; index 0 is not used */
long long least_lining(int n, int k, const int* price, const int* rock) {
    char* crossed = (char*)calloc(k + 1, 1);
    long long** best = (long long**)calloc(k + 1, sizeof(long long*));
    for (int p = 2; p <= k; p++) {
        if (crossed[p]) continue;
        for (long long q = (long long)p * p; q <= k; q += p) crossed[q] = 1;
    }
    for (int size = k; size >= 1; size--) {
        int parts = n / size;
        long long* row = (long long*)malloc((parts + 1) * sizeof(long long));
        for (int t = 0; t <= parts; t++) row[t] = 1000000000000000000LL;
        for (int p = 2; (long long)p * size <= k; p++) {
            if (crossed[p]) continue;
            const long long* from = best[p * size];
            for (int t = 1; t * p <= parts; t++)
                if (from[t] < row[t * p]) row[t * p] = from[t];
        }
        if (price[size] < row[1]) row[1] = price[size];
        for (int t = 2; t <= parts; t++) {
            long long now = price[size] + rock[n - (t - 1) * size] + row[t - 1];
            if (now < row[t]) row[t] = now;
        }
        best[size] = row;
    }
    long long answer = best[1][n];
    for (int size = 1; size <= k; size++) free(best[size]);
    free(best);
    free(crossed);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* price = (int*)calloc(k + 1, sizeof(int));
    int* rock = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= k; i++) scanf("%d", &price[i]);
    for (int i = 1; i < n; i++) scanf("%d", &rock[i]);
    printf("%lld\n", least_lining(n, k, price, rock));
    free(price);
    free(rock);
    return 0;
}

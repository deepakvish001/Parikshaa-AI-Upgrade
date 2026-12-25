#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* tune holds the n tunes. Returns the serial number of its pattern modulo 1000000007. */
long long pattern_rank(int n, const int* tune) {
    const long long mod = 1000000007LL;
    int* seen = (int*)malloc(n * sizeof(int));
    int* code = (int*)malloc(n * sizeof(int));
    int* before = (int*)malloc(n * sizeof(int));
    int used = 0;
    for (int i = 0; i < n; i++) {
        before[i] = used;
        int at = 0;
        while (at < used && seen[at] != tune[i]) at++;
        if (at == used) seen[used++] = tune[i];
        code[i] = at + 1;
    }
    long long* ways = (long long*)malloc((n + 1) * sizeof(long long));
    for (int m = 0; m <= n; m++) ways[m] = 1;
    long long rank = 1;
    for (int i = n - 1; i >= 0; i--) {
        rank = (rank + (code[i] - 1) * ways[before[i]]) % mod;
        for (int m = 0; m < i; m++) ways[m] = (m * ways[m] + ways[m + 1]) % mod;
    }
    free(seen);
    free(code);
    free(before);
    free(ways);
    return rank;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* tune = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &tune[i]);
    printf("%lld\n", pattern_rank(n, tune));
    free(tune);
    return 0;
}

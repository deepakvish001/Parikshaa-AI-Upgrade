#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the overlap after letter i (0-indexed). Return the count modulo 1000000007. */
long long count_headlines(const int* p, int n, long long K) {
    const long long MOD = 1000000007;
    if (p[0] != 0) return 0;
    int* s = (int*)calloc(n + 1, sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    long long ways = K % MOD;
    for (int i = 1; i < n; i++) {
        if (p[i] > p[i - 1] + 1) return 0;
        s[i] = p[i] ? s[p[i] - 1] : i;
    }
    for (int i = 1, j = 0; i < n; i++) {
        while (j && s[i] != s[j]) j = p[j - 1];
        if (s[i] == s[j]) j++;
        if (j != p[i]) return 0;
    }
    for (int i = 0; i < n; i++) used[i] = 1;
    for (int i = 1; i < n; i++) {
        if (p[i - 1]) used[i] = used[p[i - 1]] + (p[p[i - 1]] == 0 ? 1 : 0);
        if (p[i] == 0) ways = ways * ((K > used[i] ? K - used[i] : 0) % MOD) % MOD;
    }
    free(s);
    free(used);
    return ways;
}

int main(void) {
    int n;
    long long K;
    if (scanf("%d %lld", &n, &K) != 2) return 0;
    int* p = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%lld\n", count_headlines(p, n, K));
    free(p);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_melodies(int m, int L, const int* banned, int b) {
    const long long MOD = 1000000007;
    int* mu = (int*)calloc(m + 1, sizeof(int));
    long long* ok = (long long*)calloc(m + 1, sizeof(long long));
    long long* ways = (long long*)calloc(m + 1, sizeof(long long));
    long long* next = (long long*)calloc(m + 1, sizeof(long long));
    mu[1] = 1;
    for (int d = 1; d <= m; d++)
        for (int x = 2 * d; x <= m; x += d) mu[x] -= mu[d];
    for (int x = 1; x <= m; x++) ok[x] = 1;
    for (int i = 0; i < b; i++) ok[banned[i]] = 0;
    for (int x = 0; x <= m; x++) ways[x] = ok[x];
    for (int s = 1; s < L; s++) {
        memset(next, 0, (m + 1) * sizeof(long long));
        for (int d = 1; d <= m; d++) {
            if (!mu[d]) continue;
            long long value = 0;
            for (int x = d; x <= m; x += d) value += ways[x];
            value = (value % MOD) * mu[d];
            for (int x = d; x <= m; x += d) next[x] += value;
        }
        for (int x = 1; x <= m; x++) ways[x] = ok[x] ? (next[x] % MOD + MOD) % MOD : 0;
    }
    long long total = 0;
    for (int x = 1; x <= m; x++) total = (total + ways[x]) % MOD;
    free(mu);
    free(ok);
    free(ways);
    free(next);
    return total;
}

int main(void) {
    int m, L, b;
    if (scanf("%d %d %d", &m, &L, &b) != 3) return 0;
    int* banned = (int*)malloc((b + 1) * sizeof(int));
    for (int i = 0; i < b; i++) scanf("%d", &banned[i]);
    printf("%lld\n", count_melodies(m, L, banned, b));
    free(banned);
    return 0;
}

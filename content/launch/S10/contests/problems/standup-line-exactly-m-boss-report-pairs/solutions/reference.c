#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* boss[i] is the boss of agent i for i = 2..n. Return the count modulo 998244353. */
long long count_lines(int n, const int* boss, int m) {
    const long long mod = 998244353LL;
    long long** ways = (long long**)malloc(sizeof(long long*) * (n + 1));
    int* length = (int*)malloc(sizeof(int) * (n + 1));
    for (int v = 1; v <= n; v++) {
        ways[v] = (long long*)calloc(3, sizeof(long long));
        ways[v][0] = 1;
        length[v] = 1;
    }
    for (int child = n; child > 1; child--) {
        int parent = boss[child];
        int s = length[child], t = length[parent], w = s + t;
        long long* merged = (long long*)calloc(3 * (size_t)w, sizeof(long long));
        const long long* c = ways[child];
        const long long* up = ways[parent];
        for (int j = 0; j < s; j++) {
            long long free_child = (c[j] + c[s + j]) % mod;
            long long cut = (c[j] + 2 * (c[s + j] + c[2 * s + j])) % mod;
            for (int i = 0; i < t; i++) {
                for (int d = 0; d < 3; d++) merged[d * w + i + j] = (merged[d * w + i + j] + up[d * t + i] * cut) % mod;
                for (int d = 1; d < 3; d++) merged[d * w + i + j + 1] = (merged[d * w + i + j + 1] + up[(d - 1) * t + i] * free_child) % mod;
            }
        }
        free(ways[child]);
        free(ways[parent]);
        ways[parent] = merged;
        length[parent] = w;
    }
    long long* factorial = (long long*)malloc(sizeof(long long) * (n + 1));
    long long* inverse = (long long*)malloc(sizeof(long long) * (n + 1));
    factorial[0] = 1;
    for (int i = 1; i <= n; i++) factorial[i] = factorial[i - 1] * i % mod;
    long long base = factorial[n];
    inverse[n] = 1;
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) inverse[n] = inverse[n] * base % mod;
        base = base * base % mod;
    }
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % mod;
    long long answer = 0;
    int len = length[1];
    for (int j = m; j < n; j++) {
        long long total = (ways[1][j] + 2 * (ways[1][len + j] + ways[1][2 * len + j])) % mod;
        long long term = factorial[j] * inverse[m] % mod * inverse[j - m] % mod * total % mod * factorial[n - j] % mod;
        answer = (answer + ((j - m) % 2 ? mod - term : term)) % mod;
    }
    free(ways[1]);
    free(ways);
    free(length);
    free(factorial);
    free(inverse);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* boss = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &boss[i]);
    printf("%lld\n", count_lines(n, boss, m));
    free(boss);
    return 0;
}

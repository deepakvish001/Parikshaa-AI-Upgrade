#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a holds the n grades. Return the number of plans modulo 998244353. */
long long seal_plans(int n, int K, const long long* a) {
    const long long MOD = 998244353;
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    long long* prefix = (long long*)calloc(n + 2, sizeof(long long));
    long long* top = (long long*)calloc(n + 1, sizeof(long long));
    int* lo = (int*)calloc(n + 1, sizeof(int));
    int* hi = (int*)calloc(n + 1, sizeof(int));
    ways[0] = 1;
    prefix[1] = 1;
    int front = 0, back = 0;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        long long grade = a[i - 1];
        int start = i - 1;
        while (back > front && top[back - 1] <= grade) {
            back--;
            start = lo[back];
            long long sum = (prefix[hi[back] + 1] - prefix[lo[back]] + MOD) % MOD;
            total = (total - top[back] % MOD * sum % MOD + MOD) % MOD;
        }
        top[back] = grade;
        lo[back] = start;
        hi[back] = i - 1;
        total = (total + grade % MOD * ((prefix[i] - prefix[start] + MOD) % MOD)) % MOD;
        back++;
        int gone = i - K - 1;
        if (gone >= 0) {
            total = (total - top[front] % MOD * ways[gone] % MOD + MOD) % MOD;
            lo[front]++;
            if (lo[front] > hi[front]) front++;
        }
        ways[i] = total;
        prefix[i + 1] = (prefix[i] + total) % MOD;
    }
    long long result = ways[n];
    free(ways);
    free(prefix);
    free(top);
    free(lo);
    free(hi);
    return result;
}

int main(void) {
    int n, K;
    if (scanf("%d %d", &n, &K) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", seal_plans(n, K, a));
    free(a);
    return 0;
}

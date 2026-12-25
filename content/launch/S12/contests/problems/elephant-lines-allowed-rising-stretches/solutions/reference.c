#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

int count_lineups(int n, int m, const int* sizes) {
    long long* allowed = (long long*)calloc(6 * (n + 1), sizeof(long long));
    long long *weight = allowed + n + 1, *fact = weight + n + 1, *inverse = fact + n + 1, *share = inverse + n + 1, *ways = share + n + 1;
    for (int i = 0; i < m; i++) allowed[sizes[i]] = 1;
    for (int size = 1; size <= n; size++) {
        long long value = allowed[size];
        for (int j = 1; j < size; j++)
            if (allowed[j]) value = (value + MOD - weight[size - j]) % MOD;
        weight[size] = value;
    }
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[n], power = MOD - 2, result = 1;
    while (power > 0) {
        if (power & 1) result = result * base % MOD;
        base = base * base % MOD;
        power >>= 1;
    }
    inverse[n] = result;
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    for (int s = 1; s <= n; s++) share[s] = weight[s] * inverse[s] % MOD;
    ways[0] = 1;
    for (int length = 1; length <= n; length++) {
        long long value = 0;
        for (int s = 1; s <= length; s++) value = (value + share[s] * ways[length - s]) % MOD;
        ways[length] = value;
    }
    int answer = (int)(ways[n] * fact[n] % MOD);
    free(allowed);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* sizes = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &sizes[i]);
    printf("%d\n", count_lineups(n, m, sizes));
    free(sizes);
    return 0;
}

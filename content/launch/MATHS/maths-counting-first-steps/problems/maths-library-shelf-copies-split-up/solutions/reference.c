#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

/* Writes into answer[i] the number of rows where the copies of title i are not together. */
void split_rows(int k, const int* c, long long* answer) {
    int s = 0;
    for (int i = 0; i < k; i++) s += c[i];
    long long* fact = (long long*)malloc((s + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((s + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= s; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[s] = power(fact[s], MOD - 2);
    for (int i = s; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long base = 1;
    for (int i = 0; i < k; i++) base = base * inv[c[i]] % MOD;
    long long total = fact[s] * base % MOD;
    for (int i = 0; i < k; i++) {
        long long block = fact[s - c[i] + 1] * base % MOD * fact[c[i]] % MOD;
        answer[i] = (total - block + MOD) % MOD;
    }
    free(fact);
    free(inv);
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int* c = (int*)malloc(k * sizeof(int));
    long long* answer = (long long*)malloc(k * sizeof(long long));
    for (int i = 0; i < k; i++) scanf("%d", &c[i]);
    split_rows(k, c, answer);
    for (int i = 0; i < k; i++) printf("%lld ", answer[i]);
    printf("\n");
    return 0;
}

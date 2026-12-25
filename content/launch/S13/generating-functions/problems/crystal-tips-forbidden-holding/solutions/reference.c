#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* Writes the answer to question i (n[i], k[i], r[i]) to answers[i]. */
void count_crystals(int t, const int* n, const int* k, const int* r, long long* answers) {
    int top = 1;
    for (int i = 0; i < t; i++)
        if (n[i] > top) top = n[i];
    long long* fact = (long long*)malloc((top + 1) * sizeof(long long));
    long long* back = (long long*)malloc((top + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    back[top] = 1;
    for (long long b = fact[top], e = MOD - 2; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) back[top] = back[top] * b % MOD;
    for (int i = top; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    for (int i = 0; i < t; i++) {
        long long inner = n[i] - k[i], total = 0;
        for (long long j = 0; j <= inner; j++) {
            long long u = inner - j;
            long long extra = n[i] - 1 - r[i] * j - u; /* what is left after 1 for each free number */
            if (extra < 0) break;
            long long ways = extra == 0 ? 1 : 0;
            if (u > 0) ways = fact[extra + u - 1] * back[extra] % MOD * back[u - 1] % MOD;
            long long term = ways * back[j] % MOD * back[u] % MOD;
            total += j % 2 == 0 ? term : MOD - term;
        }
        /* rows: C(n, k) * inner! * total, and one of n turns is a crystal */
        answers[i] = fact[n[i] - 1] * back[k[i]] % MOD * (total % MOD) % MOD;
    }
    free(fact);
    free(back);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int* q = (int*)malloc(3 * t * sizeof(int));
    long long* answers = (long long*)malloc(t * sizeof(long long));
    for (int i = 0; i < t; i++) scanf("%d %d %d", &q[i], &q[t + i], &q[2 * t + i]);
    count_crystals(t, q, q + t, q + 2 * t, answers);
    for (int i = 0; i < t; i++) printf("%lld\n", answers[i]);
    free(q);
    free(answers);
    return 0;
}

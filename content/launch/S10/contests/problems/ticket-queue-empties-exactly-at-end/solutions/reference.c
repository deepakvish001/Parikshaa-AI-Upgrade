#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_in(long long x, long long p) {
    long long total = 0;
    while (x) {
        x /= p;
        total += x;
    }
    return total;
}

static long long binomial_mod(int top, int r, long long mod, const int* primes, int count) {
    if (r < 0 || r > top) return 0;
    long long value = 1 % mod;
    for (int i = 0; i < count && primes[i] <= top; i++) {
        int p = primes[i];
        long long e = power_in(top, p) - power_in(r, p) - power_in(top - r, p);
        for (long long j = 0; j < e; j++) value = value * p % mod;
    }
    return value;
}
/* cases holds n, s, k for each case. Writes one answer modulo mod per case. */
void count_logs(const int* cases, int q, long long mod, long long* answers) {
    int limit = 1;
    for (int i = 0; i < q; i++)
        if (cases[3 * i] > limit) limit = cases[3 * i];
    char* composite = (char*)calloc(limit + 1, 1);
    int* primes = (int*)malloc((limit + 1) * sizeof(int));
    int count = 0;
    for (long long p = 2; p <= limit; p++) {
        if (composite[p]) continue;
        primes[count++] = (int)p;
        for (long long x = p * p; x <= limit; x += p) composite[x] = 1;
    }
    for (int i = 0; i < q; i++) {
        int n = cases[3 * i], s = cases[3 * i + 1], k = cases[3 * i + 2];
        answers[i] = 0;
        if (n < s || (n - s) % (k + 1)) continue;
        int a = (n - s) / (k + 1);
        long long stay = binomial_mod(n - 1, a, mod, primes, count);
        long long early = binomial_mod(n - 1, a - 1, mod, primes, count);
        answers[i] = ((stay - k * early % mod) % mod + mod) % mod;
    }
    free(composite);
    free(primes);
}

int main(void) {
    int q;
    long long mod;
    if (scanf("%d %lld", &q, &mod) != 2) return 0;
    int* cases = (int*)malloc(3 * q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &cases[i]);
    count_logs(cases, q, mod, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    free(cases);
    free(answers);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long power_mod(long long b, long long e, long long m) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % m;
        b = b * b % m;
        e >>= 1;
    }
    return r;
}

long long common_part(long long a, long long b) {
    while (b != 0) {
        long long c = a % b;
        a = b;
        b = c;
    }
    return a;
}

/* rules[i] is the number of day i+1. Writes the number of groups after each day into answers. */
void group_counts(int p, int k, const int* rules, int n, long long* answers) {
    long long m = 1;
    for (int i = 0; i < k; i++) m *= p;
    long long phi = m / p * (p - 1);
    long long primes[40];
    int count = 0;
    long long rest = phi;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d == 0) {
            primes[count++] = d;
            while (rest % d == 0) rest /= d;
        }
    }
    if (rest > 1) primes[count++] = rest;

    long long L = 1, groups = m;
    for (int day = 0; day < n; day++) {
        int a = rules[day];
        if (power_mod(a, L, m) != 1) {
            long long order = phi;
            for (int i = 0; i < count; i++)
                while (order % primes[i] == 0 && power_mod(a, order / primes[i], m) == 1) order /= primes[i];
            L = L / common_part(L, order) * order;

            groups = 1;
            long long pj = 1;
            for (int j = 1; j <= k; j++) {
                pj *= p;
                long long image = L / common_part(L, m / pj);
                groups += (pj - pj / p) / image;
            }
        }
        answers[day] = groups;
    }
}

int main(void) {
    int p, k, n;
    if (scanf("%d %d %d", &p, &k, &n) != 3) return 0;
    int* rules = (int*)malloc(n * sizeof(int));
    long long* answers = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &rules[i]);
    group_counts(p, k, rules, n, answers);
    for (int i = 0; i < n; i++) printf("%lld%c", answers[i], i + 1 < n ? ' ' : '\n');
    free(rules);
    free(answers);
    return 0;
}

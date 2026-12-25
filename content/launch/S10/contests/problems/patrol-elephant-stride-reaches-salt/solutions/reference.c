#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes one answer for each question (x[j], last[j]) into answers. */
void count_strides(long long n, int q, const long long* x, const long long* last, long long* answers) {
    long long primes[40], rest = n;
    int k = 0;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d) continue;
        primes[k++] = d;
        while (rest % d == 0) rest /= d;
    }
    if (rest > 1) primes[k++] = rest;
    static long long value[1 << 12];
    static int sign[1 << 12];
    for (int j = 0; j < q; j++) {
        value[0] = 1;
        sign[0] = 1;
        int have = 1;
        for (int a = 0; a < k; a++) {
            long long p = primes[a], power = p;
            while (n % power == 0 && x[j] % power == 0) power *= p;
            if (n % power != 0) continue;
            for (int i = 0; i < have; i++) {
                value[have + i] = value[i] * power;
                sign[have + i] = -sign[i];
            }
            have *= 2;
        }
        long long total = 0;
        for (int i = 0; i < have; i++) total += sign[i] * (last[j] / value[i]);
        answers[j] = total;
    }
}

int main(void) {
    long long n;
    int q;
    static long long x[1005], last[1005], answers[1005];
    if (scanf("%lld %d", &n, &q) != 2) return 0;
    for (int j = 0; j < q; j++) scanf("%lld %lld", &x[j], &last[j]);
    count_strides(n, q, x, last, answers);
    for (int j = 0; j < q; j++) printf("%lld\n", answers[j]);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL
#define N 400001
static long long fact[N], inv_[N];

static long long power(long long b, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

static long long choose(int n, int r) {
    if (r < 0 || r > n) return 0;
    return fact[n] * inv_[r] % M * inv_[n - r] % M;
}

/* queries holds q triples a, b, d. Writes squads and caps for each into answers (2 per question). */
void squad_counts(int q, const int* queries, long long* answers) {
    fact[0] = 1;
    for (int i = 1; i < N; i++) fact[i] = fact[i - 1] * i % M;
    inv_[N - 1] = power(fact[N - 1], M - 2);
    for (int i = N - 1; i > 0; i--) inv_[i - 1] = inv_[i] * i % M;
    for (int t = 0; t < q; t++) {
        int a = queries[3 * t], b = queries[3 * t + 1], d = queries[3 * t + 2];
        answers[2 * t] = choose(a + b, b + d);
        answers[2 * t + 1] = a * choose(a + b - 1, b + d - 1) % M;
    }
}

static int input[60000];
static long long output[40000];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < 3 * q; i++) scanf("%d", &input[i]);
    squad_counts(q, input, output);
    for (int t = 0; t < q; t++) printf("%lld %lld\n", output[2 * t], output[2 * t + 1]);
    return 0;
}

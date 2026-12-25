#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL
#define N 200003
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

static long long choose(int a, int b) {
    if (b > a) return 0;
    return fact[a] * inv_[b] % M * inv_[a - b] % M;
}

static long long upto(int n, long long k) {
    return ((k + 1) * choose(n + 1, (int)k + 2) + k * choose(n + 1, (int)k + 1)) % M;
}

/* queries holds q triples L, R, k. Writes the q totals into answers. */
void tea_bills(int q, const int* queries, long long* answers) {
    fact[0] = 1;
    for (int i = 1; i < N; i++) fact[i] = fact[i - 1] * i % M;
    inv_[N - 1] = power(fact[N - 1], M - 2);
    for (int i = N - 1; i > 0; i--) inv_[i - 1] = inv_[i] * i % M;
    for (int t = 0; t < q; t++) {
        int low = queries[3 * t], high = queries[3 * t + 1], k = queries[3 * t + 2];
        answers[t] = (upto(high, k) - upto(low - 1, k) + M) % M;
    }
}

static int input[90000];
static long long output[30000];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < 3 * q; i++) scanf("%d", &input[i]);
    tea_bills(q, input, output);
    for (int t = 0; t < q; t++) printf("%lld\n", output[t]);
    return 0;
}

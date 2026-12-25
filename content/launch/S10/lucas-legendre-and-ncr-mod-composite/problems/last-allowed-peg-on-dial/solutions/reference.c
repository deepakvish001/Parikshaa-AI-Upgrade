#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long P, F[100005], I[100005];

/* Returns the peg and writes its mark. */
long long last_peg(long long n, long long K, long long* mark_out) {
    long long top = 1;
    while (top <= n / P) top *= P;
    long long k = 0, mark = 1;
    int tight = 1;
    for (; top > 0; top /= P) {
        long long a = n / top % P, b = K / top % P;
        long long d = tight && b < a ? b : a;
        if (d < b) tight = 0;
        mark = mark * F[a] % P * I[d] % P * I[a - d] % P;
        k += d * top;
    }
    *mark_out = mark;
    return k;
}

int main(void) {
    int t;
    if (scanf("%d %lld", &t, &P) != 2) return 0;
    F[0] = 1;
    for (int i = 1; i < P; i++) F[i] = F[i - 1] * i % P;
    long long base = F[P - 1], result = 1;
    for (long long e = P - 2; e > 0; e >>= 1) {
        if (e & 1) result = result * base % P;
        base = base * base % P;
    }
    I[P - 1] = result;
    for (int i = P - 1; i > 0; i--) I[i - 1] = I[i] * i % P;
    while (t--) {
        long long n, K, mark;
        if (scanf("%lld %lld", &n, &K) != 2) return 0;
        long long k = last_peg(n, K, &mark);
        printf("%lld %lld\n", k, mark);
    }
    return 0;
}

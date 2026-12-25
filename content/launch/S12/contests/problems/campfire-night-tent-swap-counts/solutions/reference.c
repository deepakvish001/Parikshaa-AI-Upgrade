#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL

static long long power(long long a, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * a % P;
        a = a * a % P;
        e >>= 1;
    }
    return r;
}

static void transform(long long* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) {
            long long t = a[i];
            a[i] = a[j];
            a[j] = t;
        }
    }
    long long* w = (long long*)malloc((n / 2 + 1) * sizeof(long long));
    for (int len = 2; len <= n; len <<= 1) {
        long long step = power(3, (P - 1) / len);
        if (back) step = power(step, P - 2);
        w[0] = 1;
        for (int k = 1; k < len / 2; k++) w[k] = w[k - 1] * step % P;
        for (int i = 0; i < n; i += len)
            for (int k = 0; k < len / 2; k++) {
                long long u = a[i + k], v = a[i + k + len / 2] * w[k] % P;
                a[i + k] = (u + v) % P;
                a[i + k + len / 2] = (u - v + P) % P;
            }
    }
    free(w);
    if (back) {
        long long inv = power(n, P - 2);
        for (int i = 0; i < n; i++) a[i] = a[i] * inv % P;
    }
}

/* returns a new array of na + nb - 1 numbers */
static long long* multiply(const long long* a, int na, const long long* b, int nb) {
    int size = na + nb - 1, n = 1;
    while (n < size) n <<= 1;
    long long* x = (long long*)calloc(n, sizeof(long long));
    long long* y = (long long*)calloc(n, sizeof(long long));
    memcpy(x, a, na * sizeof(long long));
    memcpy(y, b, nb * sizeof(long long));
    transform(x, n, 0);
    transform(y, n, 0);
    for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % P;
    transform(x, n, 1);
    free(y);
    return x;
}

static int gcd_of(int a, int b) { return b == 0 ? a : gcd_of(b, a % b); }

/* answer has room for n + 1 numbers */
void tent_counts(int n, int d, long long* answer) {
    long long* fact = (long long*)malloc((2 * n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((2 * n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= 2 * n; i++) fact[i] = fact[i - 1] * i % P;
    inv[2 * n] = power(fact[2 * n], P - 2);
    for (int i = 2 * n; i > 0; i--) inv[i - 1] = inv[i] * i % P;
    int g = gcd_of(n, d), length = n / g, lines = 2 * length;
    long long* base = (long long*)malloc((length + 1) * sizeof(long long));
    int base_size = length + 1, picks_size = 1;
    for (int k = 0; k <= length; k++) base[k] = lines * fact[lines - k - 1] % P * inv[k] % P * inv[lines - 2 * k] % P;
    long long* picks = (long long*)malloc(sizeof(long long));
    picks[0] = 1;
    for (int e = g; e;) {
        if (e & 1) {
            long long* next = multiply(picks, picks_size, base, base_size);
            picks_size += base_size - 1;
            free(picks);
            picks = next;
        }
        e >>= 1;
        if (e) {
            long long* next = multiply(base, base_size, base, base_size);
            base_size = 2 * base_size - 1;
            free(base);
            base = next;
        }
    }
    long long* top = (long long*)malloc((n + 1) * sizeof(long long));
    long long* signs = (long long*)malloc((n + 1) * sizeof(long long));
    for (int k = 0; k <= n; k++) top[n - k] = picks[k] * fact[n - k] % P * fact[k] % P;
    for (int j = 0; j <= n; j++) signs[j] = j % 2 == 0 ? inv[j] : (P - inv[j]) % P;
    long long* mixed = multiply(top, n + 1, signs, n + 1);
    for (int m = 0; m <= n; m++) answer[m] = mixed[n - m] * inv[m] % P;
    free(fact);
    free(inv);
    free(base);
    free(picks);
    free(top);
    free(signs);
    free(mixed);
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    long long* answer = (long long*)calloc(n + 1, sizeof(long long));
    tent_counts(n, d, answer);
    for (int m = 0; m <= n; m++) printf("%lld%c", answer[m], m < n ? ' ' : '\n');
    free(answer);
    return 0;
}

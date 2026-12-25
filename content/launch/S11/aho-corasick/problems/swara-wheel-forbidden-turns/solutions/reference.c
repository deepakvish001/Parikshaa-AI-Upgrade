#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
typedef struct {
    long long a[16][16];
} Matrix;

static Matrix powers[2000];
static int divisors[2000];

static void times(const Matrix* x, const Matrix* y, Matrix* z, int size) {
    Matrix out;
    for (int i = 0; i < size; i++)
        for (int j = 0; j < size; j++) {
            long long acc = 0;
            for (int t = 0; t < size; t++) acc = (acc + x->a[i][t] * y->a[t][j]) % MOD;
            out.a[i][j] = acc;
        }
    *z = out;
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

int count_wheels(int n, int m, char phrases[][20]) {
    const char* swaras = "SRGMPDN";
    int go[16][7] = {0}, fail[16] = {0}, order[16] = {0}, bad[16] = {0}, safe[16], id[16];
    int count = 1;
    for (int i = 0; i < m; i++) {
        int u = 0;
        for (const char* p = phrases[i]; *p; p++) {
            int c = (int)(strchr(swaras, *p) - swaras);
            if (!go[u][c]) go[u][c] = count++;
            u = go[u][c];
        }
        bad[u] = 1;
    }
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = order[at];
        if (u) bad[u] |= bad[fail[u]];
        for (int c = 0; c < 7; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order[tail++] = v;
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    int size = 0;
    for (int u = 0; u < count; u++)
        if (!bad[u]) {
            id[u] = size;
            safe[size++] = u;
        }
    int primes[32], prime_count = 0, divisor_count = 0, rest = n;
    for (int p = 2; (long long)p * p <= rest; p++)
        if (rest % p == 0) {
            primes[prime_count++] = p;
            while (rest % p == 0) rest /= p;
        }
    if (rest > 1) primes[prime_count++] = rest;
    for (int d = 1; (long long)d * d <= n; d++)
        if (n % d == 0) {
            divisors[divisor_count++] = d;
            if (d != n / d) divisors[divisor_count++] = n / d;
        }
    qsort(divisors, divisor_count, sizeof(int), by_value);
    memset(&powers[0], 0, sizeof(Matrix));
    for (int i = 0; i < size; i++)
        for (int c = 0; c < 7; c++) {
            int v = go[safe[i]][c];
            if (!bad[v]) powers[0].a[i][id[v]]++;
        }
    long long total = 0;
    for (int at = 0; at < divisor_count; at++) {
        int d = divisors[at];
        if (d > 1) {
            int q = 0;
            for (int j = 0; j < prime_count; j++)
                if (d % primes[j] == 0) {
                    q = primes[j];
                    break;
                }
            int smaller = d / q;
            const Matrix* base = &powers[(int*)bsearch(&smaller, divisors, divisor_count, sizeof(int), by_value) - divisors];
            powers[at] = *base;
            int top = 0;
            while (q >> (top + 1)) top++;
            for (int bit = top - 1; bit >= 0; bit--) {
                times(&powers[at], &powers[at], &powers[at], size);
                if (q >> bit & 1) times(&powers[at], base, &powers[at], size);
            }
        }
        long long phi = n / d, closed = 0;
        for (int j = 0; j < prime_count; j++)
            if ((n / d) % primes[j] == 0) phi = phi / primes[j] * (primes[j] - 1);
        for (int i = 0; i < size; i++) closed += powers[at].a[i][i];
        total = (total + phi * (closed % MOD)) % MOD;
    }
    long long inverse = 1, b = n, e = MOD - 2;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) inverse = inverse * b % MOD;
    return (int)(total * inverse % MOD);
}

static char phrases[16][20];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%19s", phrases[i]) != 1) return 0;
    printf("%d\n", count_wheels(n, m, phrases));
    return 0;
}

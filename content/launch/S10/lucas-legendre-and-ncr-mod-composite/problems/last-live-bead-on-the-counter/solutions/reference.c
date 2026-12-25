#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power(long long x, long long e, long long m) {
    long long r = 1 % m;
    for (x %= m; e > 0; e >>= 1, x = x * x % m)
        if (e & 1) r = r * x % m;
    return r;
}

/* For each query i, write the number of zeros and the last non-zero digit. */
void last_beads(long long b, int t, const long long* n, const long long* k, long long* zeros_out, long long* digit_out) {
    long long P[10], A[10], Q[10], phi[10], inverse[10], weight[10];
    long long* table[10];
    int w = 0;
    long long left = b;
    for (long long p = 2; left > 1; p++) {
        if (p * p > left) p = left;
        if (left % p) continue;
        long long a = 0, q = 1;
        while (left % p == 0) left /= p, a++, q *= p;
        P[w] = p, A[w] = a, Q[w] = q, phi[w] = q / p * (p - 1);
        table[w] = (long long*)malloc(q * sizeof(long long));
        table[w][0] = 1;
        for (long long i = 1; i < q; i++) table[w][i] = table[w][i - 1] * (i % p ? i : 1) % q;
        inverse[w] = power(b / q, phi[w] - 1, q);
        weight[w] = b / q * inverse[w];
        w++;
    }
    for (int j = 0; j < t; j++) {
        long long vs[10], units[10], zeros = 1000;
        for (int i = 0; i < w; i++) {
            long long args[3] = {n[j], k[j], n[j] - k[j]}, count[3], unit[3];
            for (int s = 0; s < 3; s++) {
                long long m = args[s], c = 0, u = 1, full = 0;
                while (m) {
                    full += m / Q[i];
                    u = u * table[i][m % Q[i]] % Q[i];
                    m /= P[i];
                    c += m;
                }
                if (full & 1) u = u * table[i][Q[i] - 1] % Q[i];
                count[s] = c, unit[s] = u;
            }
            vs[i] = count[0] - count[1] - count[2];
            units[i] = unit[0] * power(unit[1] * unit[2], phi[i] - 1, Q[i]) % Q[i];
            if (vs[i] / A[i] < zeros) zeros = vs[i] / A[i];
        }
        long long total = 0;
        for (int i = 0; i < w; i++) {
            long long rest = units[i] * power(P[i], vs[i] - A[i] * zeros, Q[i]) % Q[i];
            rest = rest * power(inverse[i], zeros, Q[i]) % Q[i];
            total = (total + rest * weight[i]) % b;
        }
        zeros_out[j] = zeros;
        digit_out[j] = total;
    }
    for (int i = 0; i < w; i++) free(table[i]);
}

int main(void) {
    long long b;
    int t;
    if (scanf("%lld %d", &b, &t) != 2) return 0;
    long long* n = (long long*)malloc(t * sizeof(long long));
    long long* k = (long long*)malloc(t * sizeof(long long));
    long long* zeros = (long long*)malloc(t * sizeof(long long));
    long long* digit = (long long*)malloc(t * sizeof(long long));
    for (int i = 0; i < t; i++) scanf("%lld %lld", &n[i], &k[i]);
    last_beads(b, t, n, k, zeros, digit);
    for (int i = 0; i < t; i++) printf("%lld %lld\n", zeros[i], digit[i]);
    free(n);
    free(k);
    free(zeros);
    free(digit);
    return 0;
}

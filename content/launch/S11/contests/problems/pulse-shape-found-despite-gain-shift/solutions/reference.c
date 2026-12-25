#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void transform(double* re, double* im, int n, const double* c, const double* sn) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) {
            double x = re[i];
            re[i] = re[j];
            re[j] = x;
            x = im[i];
            im[i] = im[j];
            im[j] = x;
        }
    }
    for (int half = 1; half < n; half *= 2) {
        int step = n / (2 * half);
        for (int start = 0; start < n; start += 2 * half)
            for (int i = 0; i < half; i++) {
                int u = start + i, v = u + half;
                double x = re[v] * c[i * step] - im[v] * sn[i * step];
                double y = re[v] * sn[i * step] + im[v] * c[i * step];
                re[v] = re[u] - x;
                im[v] = im[u] - y;
                re[u] += x;
                im[u] += y;
            }
    }
}

static long long* multiply(const int* a, int na, const int* b, int nb) {
    int n = 1;
    while (n < na + nb) n *= 2;
    double* c = malloc((n / 2 + 1) * sizeof(double));
    double* sn = malloc((n / 2 + 1) * sizeof(double));
    for (int i = 0; i < n / 2; i++) {
        c[i] = cos(2 * acos(-1.0) * i / n);
        sn[i] = sin(2 * acos(-1.0) * i / n);
    }
    double* ar = calloc(n, sizeof(double));
    double* ai = calloc(n, sizeof(double));
    double* br = calloc(n, sizeof(double));
    double* bi = calloc(n, sizeof(double));
    for (int i = 0; i < na; i++) ar[i] = a[i];
    for (int i = 0; i < nb; i++) br[i] = b[i];
    transform(ar, ai, n, c, sn);
    transform(br, bi, n, c, sn);
    for (int i = 0; i < n; i++) {
        double x = ar[i] * br[i] - ai[i] * bi[i];
        double y = ar[i] * bi[i] + ai[i] * br[i];
        ar[i] = x;
        ai[i] = -y;
    }
    transform(ar, ai, n, c, sn);
    long long* out = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) out[i] = llround(ar[i] / n);
    free(c);
    free(sn);
    free(ar);
    free(ai);
    free(br);
    free(bi);
    return out;
}

/* write the starts (counted from 1) into starts and return how many there are */
int find_pulse(const int* s, int n, const int* t, int m, int* starts) {
    int first = -1;
    int* weight = calloc(m, sizeof(int));
    int* reversed = calloc(m, sizeof(int));
    int* square = calloc(n, sizeof(int));
    long long known = 0, pulse_sum = 0, pulse_squares = 0;
    for (int i = 0; i < m; i++) {
        reversed[m - 1 - i] = t[i];
        if (t[i] != 0) {
            weight[m - 1 - i] = 1;
            known++;
            if (first < 0) first = i;
        }
        pulse_sum += t[i];
        pulse_squares += (long long)t[i] * t[i];
    }
    for (int i = 0; i < n; i++) square[i] = s[i] * s[i];
    long long* squares = multiply(weight, m, square, n);
    long long* crossed = multiply(reversed, m, s, n);
    long long* plain = multiply(weight, m, s, n);
    int count = 0;
    for (int d = 0; d + m <= n; d++) {
        long long c = s[d + first] - t[first];
        int k = m - 1 + d;
        long long total = squares[k] - 2 * crossed[k] - 2 * c * plain[k] + pulse_squares + 2 * c * pulse_sum + known * c * c;
        if (total == 0) starts[count++] = d + 1;
    }
    free(weight);
    free(reversed);
    free(square);
    free(squares);
    free(crossed);
    free(plain);
    return count;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* s = malloc(n * sizeof(int));
    int* t = malloc(m * sizeof(int));
    int* starts = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    for (int i = 0; i < m; i++) scanf("%d", &t[i]);
    int count = find_pulse(s, n, t, m, starts);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf(i ? " %d" : "%d", starts[i]);
    if (count > 0) printf("\n");
    return 0;
}

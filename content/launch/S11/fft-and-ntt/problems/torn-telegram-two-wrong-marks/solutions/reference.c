#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void ntt(int* a, int n, int inverse) {
    int* w = (int*)malloc(n * sizeof(int));
    for (int h = 1; h < n; h *= 2) {
        long long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
        if (inverse) step = power(step, MOD - 2);
        for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = cur;
    }
    for (int k = 1; k < n; k *= 2) {
        int h = inverse ? k : n / (2 * k);
        for (int s = 0; s < n; s += 2 * h)
            for (int j = 0; j < h; j++) {
                int u = a[s + j], v = a[s + j + h];
                if (inverse) v = (long long)v * w[h + j] % MOD;
                int sum = u + v >= MOD ? u + v - MOD : u + v;
                int dif = u - v < 0 ? u - v + MOD : u - v;
                a[s + j] = sum;
                a[s + j + h] = inverse ? dif : (long long)dif * w[h + j] % MOD;
            }
    }
    free(w);
}

/* Returns a new array of na + nb - 1 values (mod MOD). */
int* multiply(const int* a, int na, const int* b, int nb) {
    int size = na + nb - 1, n = 1;
    while (n < size) n *= 2;
    int* x = (int*)calloc(n, sizeof(int));
    int* y = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < na; i++) x[i] = a[i];
    for (int i = 0; i < nb; i++) y[i] = b[i];
    ntt(x, n, 0);
    ntt(y, n, 0);
    long long scale = power(n, MOD - 2);
    for (int i = 0; i < n; i++) x[i] = (long long)x[i] * y[i] % MOD * scale % MOD;
    ntt(x, n, 1);
    free(y);
    return x;
}

/* Writes {start, k, place, place} into out[row] for every start with k <= 2; returns the rows. */
int near_matches(const char* tape, int n, const char* word, int m, int (*out)[4]) {
    int* tapeDot = (int*)malloc(n * sizeof(int));
    int* tapeDash = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        tapeDot[i] = tape[i] == '.';
        tapeDash[i] = tape[i] == '-';
    }
    long long* sums[3];
    for (int e = 0; e < 3; e++) {
        int* onDot = (int*)calloc(m, sizeof(int));
        int* onDash = (int*)calloc(m, sizeof(int));
        for (int i = 0; i < m; i++) {
            long long j = m - 1 - i, weight = e == 0 ? 1 : e == 1 ? j : j * j % MOD;
            if (word[j] == '-') onDot[i] = weight;
            if (word[j] == '.') onDash[i] = weight;
        }
        int* first = multiply(tapeDot, n, onDot, m);
        int* second = multiply(tapeDash, n, onDash, m);
        sums[e] = (long long*)malloc((n - m + 1) * sizeof(long long));
        for (int s = 0; s <= n - m; s++) sums[e][s] = ((long long)first[m - 1 + s] + second[m - 1 + s]) % MOD;
        free(onDot);
        free(onDash);
        free(first);
        free(second);
    }
    int rows = 0;
    for (int s = 0; s <= n - m; s++) {
        long long k = sums[0][s];
        if (k > 2) continue;
        out[rows][0] = s + 1;
        out[rows][1] = k;
        if (k == 1) out[rows][2] = sums[1][s] + 1;
        if (k == 2) {
            long long total = sums[1][s];
            long long squared = (2 * sums[2][s] - total * total) % MOD;
            squared = (squared + MOD) % MOD;
            long long low = 0, high = 40000;
            while (low < high) {
                long long mid = (low + high + 1) / 2;
                if (mid * mid <= squared) low = mid;
                else high = mid - 1;
            }
            out[rows][2] = (total - low) / 2 + 1;
            out[rows][3] = (total + low) / 2 + 1;
        }
        rows++;
    }
    free(tapeDot);
    free(tapeDash);
    for (int e = 0; e < 3; e++) free(sums[e]);
    return rows;
}

int main(void) {
    static char tape[60005], word[60005];
    static int out[60005][4];
    int n, m;
    if (scanf("%d %d %60004s %60004s", &n, &m, tape, word) != 4) return 0;
    int rows = near_matches(tape, n, word, m, out);
    printf("%d\n", rows);
    for (int r = 0; r < rows; r++) {
        printf("%d %d", out[r][0], out[r][1]);
        for (int i = 0; i < out[r][1]; i++) printf(" %d", out[r][2 + i]);
        printf("\n");
    }
    return 0;
}

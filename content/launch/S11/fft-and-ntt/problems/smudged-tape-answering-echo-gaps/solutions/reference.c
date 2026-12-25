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

/* tape is made of '.', '-' and '?'. Writes the possible gaps into out and returns how many. */
int echo_gaps(const char* tape, int* out) {
    int n = strlen(tape);
    int* dot = (int*)malloc(n * sizeof(int));
    int* dash = (int*)malloc(n * sizeof(int));
    int* backDot = (int*)malloc(n * sizeof(int));
    int* backDash = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        dot[i] = backDot[n - 1 - i] = tape[i] == '.';
        dash[i] = backDash[n - 1 - i] = tape[i] == '-';
    }
    int* dotDot = multiply(dot, n, backDot, n);
    int* dashDash = multiply(dash, n, backDash, n);
    int* dotDash = multiply(dot, n, backDash, n);
    int* dashDot = multiply(dash, n, backDot, n);
    int found = 0;
    for (int p = 1; p <= n; p++) {
        int good = 1, odd = 1;
        for (int d = p; d < n && good; d += p, odd = !odd) {
            int at = n - 1 + d;
            int pairs = odd ? dotDot[at] + dashDash[at] : dotDash[at] + dashDot[at];
            if (pairs) good = 0;
        }
        if (good) out[found++] = p;
    }
    free(dot);
    free(dash);
    free(backDot);
    free(backDash);
    free(dotDot);
    free(dashDash);
    free(dotDash);
    free(dashDot);
    return found;
}

int main(void) {
    static char tape[100005];
    static int out[100005];
    if (scanf("%100004s", tape) != 1) return 0;
    int found = echo_gaps(tape, out);
    printf("%d\n", found);
    for (int i = 0; i < found; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}

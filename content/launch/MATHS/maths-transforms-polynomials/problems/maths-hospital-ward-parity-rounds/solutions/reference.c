#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353

static int power_mod(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return (int)r;
}

static void ntt(int* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
    }
    int* w = (int*)malloc((n / 2 + 1) * sizeof(int));
    for (int half = 1; half < n; half *= 2) {
        long long step = power_mod(3, (P - 1) / (2 * half));
        if (back) step = power_mod(step, P - 2);
        w[0] = 1;
        for (int i = 1; i < half; i++) w[i] = (int)(w[i - 1] * step % P);
        for (int s = 0; s < n; s += 2 * half)
            for (int i = 0; i < half; i++) {
                int u = a[s + i], v = (int)((long long)a[s + half + i] * w[i] % P);
                a[s + i] = u >= P - v ? u - (P - v) : u + v;
                a[s + half + i] = u >= v ? u - v : u - v + P;
            }
    }
    free(w);
}

/* returns a new array of na + nb - 1 values; na and nb are at least 1 */
static int* multiply(const int* x, int na, const int* y, int nb) {
    int out = na + nb - 1, n = 1;
    while (n < out) n *= 2;
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    memcpy(a, x, na * sizeof(int));
    memcpy(b, y, nb * sizeof(int));
    ntt(a, n, 0);
    ntt(b, n, 0);
    long long scale = power_mod(n, P - 2);
    for (int i = 0; i < n; i++) a[i] = (int)((long long)a[i] * b[i] % P * scale % P);
    ntt(a, n, 1);
    free(b);
    return a;
}

static void solve_days(int low, int high, int f0, const int* g, const int* e, int* f, int* part) {
    if (high - low <= 48) {
        for (int i = low; i < high; i++) {
            if (i == 0) {
                f[0] = f0;
                continue;
            }
            long long r = part[i];
            for (int j = low; j < i; j++) r = (r + (long long)f[j] * g[i - j]) % P;
            f[i] = r % 2 == 0 ? (int)((r + e[i]) % P) : (int)(r * e[i] % P);
        }
        return;
    }
    int mid = (low + high) / 2;
    solve_days(low, mid, f0, g, e, f, part);
    int* share = multiply(f + low, mid - low, g + 1, high - low - 1);
    for (int i = mid; i < high; i++) part[i] = (part[i] + share[i - low - 1]) % P;
    free(share);
    solve_days(mid, high, f0, g, e, f, part);
}

/* g, e and f have n+1 places; place 0 of g and e is unused. */
void ward_counts(int n, int f0, const int* g, const int* e, int* f) {
    int* part = (int*)calloc(n + 1, sizeof(int));
    solve_days(0, n + 1, f0, g, e, f, part);
    free(part);
}

int main(void) {
    int n, f0;
    if (scanf("%d %d", &n, &f0) != 2) return 0;
    int* g = (int*)calloc(n + 1, sizeof(int));
    int* e = (int*)calloc(n + 1, sizeof(int));
    int* f = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &g[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &e[i]);
    ward_counts(n, f0, g, e, f);
    for (int i = 0; i <= n; i++) printf("%s%d", i ? " " : "", f[i]);
    printf("\n");
    free(g);
    free(e);
    free(f);
    return 0;
}

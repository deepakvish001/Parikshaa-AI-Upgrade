#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static void ntt(long long* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) {
            long long t = a[i];
            a[i] = a[j];
            a[j] = t;
        }
    }
    long long* root = (long long*)malloc((n / 2 + 1) * sizeof(long long));
    for (int len = 2; len <= n; len <<= 1) {
        int half = len / 2;
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        root[0] = 1;
        for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
        for (int s = 0; s < n; s += len)
            for (int i = 0; i < half; i++) {
                long long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
            }
    }
    free(root);
    if (back) {
        long long f = power(n, MOD - 2);
        for (int i = 0; i < n; i++) a[i] = a[i] * f % MOD;
    }
}

/* The first keep terms of a(x) * b(x), in a new array. */
static long long* multiply(const long long* a, int na, const long long* b, int nb, int keep) {
    int n = 1;
    while (n < na + nb - 1 || n < keep) n <<= 1;
    long long* x = (long long*)calloc(n, sizeof(long long));
    long long* y = (long long*)calloc(n, sizeof(long long));
    memcpy(x, a, na * sizeof(long long));
    memcpy(y, b, nb * sizeof(long long));
    ntt(x, n, 0);
    ntt(y, n, 0);
    for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % MOD;
    ntt(x, n, 1);
    free(y);
    return x;
}

/* The four entries in the order 00, 01, 10, 11. */
typedef struct {
    long long* at[4];
} Mat;

/* The first len numbers of a in a new array of n numbers, the rest 0. */
static long long* widen(const long long* a, int len, int n) {
    long long* out = (long long*)calloc(n, sizeof(long long));
    memcpy(out, a, len * sizeof(long long));
    return out;
}

static void drop(Mat m) {
    for (int k = 0; k < 4; k++) free(m.at[k]);
}

/* high covers nh levels, low covers nl levels. */
static Mat join(Mat high, int nh, Mat low, int nl) {
    int n = 1;
    while (n < nh + nl + 2) n <<= 1;
    Mat h, w, out;
    for (int k = 0; k < 4; k++) {
        h.at[k] = widen(high.at[k], nh + 2, n);
        w.at[k] = widen(low.at[k], nl + 2, n);
        ntt(h.at[k], n, 0);
        ntt(w.at[k], n, 0);
    }
    for (int k = 0; k < 4; k++) {
        int i = k & 2, j = k & 1;
        long long* x = (long long*)malloc(n * sizeof(long long));
        for (int t = 0; t < n; t++)
            x[t] = (h.at[i][t] * w.at[j][t] + h.at[i + 1][t] * w.at[2 + j][t]) % MOD;
        ntt(x, n, 1);
        out.at[k] = x;
    }
    drop(h);
    drop(w);
    return out;
}

/* Entry 00 of the result is the determinant of I - xT for the levels l..r-1. */
static Mat product(const long long* stay, const long long* both, int l, int r) {
    Mat m;
    if (r - l <= 32) {
        int size = r - l + 2;
        for (int k = 0; k < 4; k++) m.at[k] = (long long*)calloc(size, sizeof(long long));
        m.at[0][0] = m.at[3][0] = 1;
        for (int i = l; i < r; i++) {
            long long a = (MOD - stay[i]) % MOD, b = (MOD - both[i]) % MOD;
            for (int j = 0; j < 2; j++) {
                long long* top = widen(m.at[j], size, size);
                for (int t = 1; t < size; t++) {
                    m.at[j][t] = (m.at[j][t] + a * top[t - 1]) % MOD;
                    if (t > 1) m.at[j][t] = (m.at[j][t] + b * m.at[2 + j][t - 2]) % MOD;
                }
                free(m.at[2 + j]);
                m.at[2 + j] = top;
            }
        }
        return m;
    }
    int mid = (l + r) / 2;
    Mat high = product(stay, both, mid, r), low = product(stay, both, l, mid);
    m = join(high, r - mid, low, mid - l);
    drop(high);
    drop(low);
    return m;
}

/* stay[i], up[i], down[i] belong to level i + 1. Returns the number of histories. */
long long count_histories(int n, int s, int e, int m, const long long* stay, const long long* up,
                          const long long* down) {
    int lo = (s < e ? s : e) - 1, hi = (s < e ? e : s) - 1;
    n -= hi - lo;
    if (n < 0) return 0;
    long long direct = 1;
    for (int i = lo; i < hi; i++) direct = direct * (s < e ? up[i] : down[i]) % MOD;
    long long* both = (long long*)calloc(m, sizeof(long long));
    long long* level = (long long*)calloc(m, sizeof(long long));
    for (int i = 0; i < m; i++) level[i] = stay[i] % MOD;
    for (int i = 1; i < m; i++) both[i] = (up[i - 1] % MOD) * (down[i - 1] % MOD) % MOD;
    Mat below = product(level, both, 0, lo), middle = product(level, both, lo, hi + 1);
    Mat above = product(level, both, hi + 1, m);
    Mat part = join(middle, hi + 1 - lo, below, lo);
    Mat all = join(above, m - hi - 1, part, hi + 1);
    int size = 1;
    while (size < 2 * m + 2) size <<= 1;
    long long* start = multiply(below.at[0], lo + 1, above.at[0], m - hi, m + 1);
    long long* p = widen(start, m + 1 < lo + m - hi ? m + 1 : lo + m - hi, size);
    long long* q = widen(all.at[0], m + 1, size);
    long long* flip = (long long*)malloc(size * sizeof(long long));
    for (int i = 0; i <= m; i++) p[i] = p[i] * direct % MOD;
    while (n > 0) {
        for (int i = m + 1; i < size; i++) p[i] = q[i] = 0;
        for (int i = 0; i < size; i++) flip[i] = i % 2 == 0 ? q[i] : (MOD - q[i]) % MOD;
        ntt(p, size, 0);
        ntt(q, size, 0);
        ntt(flip, size, 0);
        for (int i = 0; i < size; i++) {
            p[i] = p[i] * flip[i] % MOD;
            q[i] = q[i] * flip[i] % MOD;
        }
        ntt(p, size, 1);
        ntt(q, size, 1);
        for (int i = 0; i <= m; i++) {
            p[i] = p[2 * i + n % 2];
            q[i] = q[2 * i];
        }
        n /= 2;
    }
    long long answer = p[0];
    drop(below);
    drop(middle);
    drop(above);
    drop(part);
    drop(all);
    free(start);
    free(p);
    free(q);
    free(flip);
    free(both);
    free(level);
    return answer;
}

int main(void) {
    int m, n, s, e;
    if (scanf("%d %d %d %d", &m, &n, &s, &e) != 4) return 0;
    long long* all = (long long*)malloc(3 * m * sizeof(long long));
    for (int i = 0; i < 3 * m - 2; i++) scanf("%lld", &all[i]);
    printf("%lld\n", count_histories(n, s, e, m, all, all + m, all + 2 * m - 1));
    free(all);
    return 0;
}

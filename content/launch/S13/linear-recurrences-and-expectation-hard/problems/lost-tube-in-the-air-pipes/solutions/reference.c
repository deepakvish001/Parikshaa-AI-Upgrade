#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* Writes c with s[m] = sum of c[j] * s[m-1-j] for all m >= the returned length. */
static int shortest_rule(int size, const long long* s, long long* c) {
    long long* old = (long long*)calloc(size + 1, sizeof(long long));
    long long* before = (long long*)calloc(size + 1, sizeof(long long));
    long long old_gap = 1;
    int len = 0, old_len = 0, old_at = -1;
    for (int m = 0; m < size; m++) {
        long long guess = 0;
        for (int j = 0; j < len; j++) guess = (guess + c[j] * s[m - 1 - j]) % MOD;
        long long gap = (s[m] - guess + MOD) % MOD;
        if (gap == 0) continue;
        if (old_at < 0) {
            len = m + 1;
            for (int j = 0; j < len; j++) c[j] = 0;
            old_at = m;
            old_gap = gap;
            continue;
        }
        long long f = gap * power(old_gap, MOD - 2) % MOD;
        int before_len = len, shift = m - old_at - 1;
        memcpy(before, c, len * sizeof(long long));
        while (len < shift + 1 + old_len) c[len++] = 0;
        c[shift] = (c[shift] + f) % MOD;
        for (int j = 0; j < old_len; j++) c[shift + 1 + j] = (c[shift + 1 + j] + (MOD - f) * old[j]) % MOD;
        if (m - before_len > old_at - old_len) {
            memcpy(old, before, before_len * sizeof(long long));
            old_len = before_len;
            old_at = m;
            old_gap = gap;
        }
    }
    free(old);
    free(before);
    return len;
}

/* all arrays have index 0 for the desk (with zeros) and 1..n for the stations */
long long expected_seconds(int n, const int* t, const int* a, const int* x, const int* b, const int* y) {
    long long* to_a = (long long*)calloc(n + 1, sizeof(long long));
    long long* to_b = (long long*)calloc(n + 1, sizeof(long long));
    long long* now = (long long*)calloc(n + 1, sizeof(long long));
    long long* later = (long long*)calloc(n + 1, sizeof(long long));
    long long* s = (long long*)calloc(2 * n + 1, sizeof(long long));
    long long* c = (long long*)calloc(2 * n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long inv = power(x[i] + y[i], MOD - 2);
        to_a[i] = x[i] * inv % MOD;
        to_b[i] = y[i] * inv % MOD;
        now[i] = t[i];
    }
    for (int m = 0; m < 2 * n; m++) {
        s[m] = now[1];
        for (int i = 1; i <= n; i++) later[i] = (to_a[i] * now[a[i]] + to_b[i] * now[b[i]]) % MOD;
        long long* swap = now;
        now = later;
        later = swap;
    }
    int len = shortest_rule(2 * n, s, c);
    /* the sum of all s[m] is N(1) / Q(1) with Q = 1 - c[0] z - c[1] z^2 - ... */
    long long left = 1, top = 0;
    for (int j = 0; j < len; j++) {
        top = (top + left * s[len - 1 - j]) % MOD;
        left = (left - c[j] + MOD) % MOD;
    }
    free(to_a);
    free(to_b);
    free(now);
    free(later);
    free(s);
    free(c);
    return top * power(left, MOD - 2) % MOD;
}

int main(void) {
    static int v[5][2001];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++)
        for (int k = 0; k < 5; k++) scanf("%d", &v[k][i]);
    printf("%lld\n", expected_seconds(n, v[0], v[1], v[2], v[3], v[4]));
    return 0;
}

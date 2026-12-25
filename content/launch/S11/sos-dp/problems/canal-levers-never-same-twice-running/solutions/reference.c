#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static void transform(long long* v, int size) {
    for (int h = 1; h < size; h *= 2)
        for (int s = 0; s < size; s += 2 * h)
            for (int i = s; i < s + h; i++) {
                long long p = v[i], r = v[i + h];
                v[i] = (p + r) % M;
                v[i + h] = (p - r + M) % M;
            }
}

/* sequences of k pulls for one transform index */
static long long walks(long long c, long long n, int k) {
    long long cm = (c % M + M) % M;
    if (k == 1) return cm;
    long long d = n - 1, u = 0, w = 1;
    for (int bit = 30; bit >= 0; bit--) {
        long long u2 = u * ((2 * w - cm * u % M + M) % M) % M;
        long long w2 = (w * w % M - d * (u * u % M) % M + M) % M;
        u = u2;
        w = w2;
        if ((k - 2) >> bit & 1) {
            long long next = (cm * w - d * u % M + M) % M;
            u = w;
            w = next;
        }
    }
    long long second = ((cm * cm - n) % M + M) % M;
    return (second * w % M - d * cm % M * u % M + M) % M;
}

/* writes the q counts into out */
void lever_ways(int m, int k, const int* a, int n, const int* t, int q, long long* out) {
    int size = 1 << m;
    long long* cnt = (long long*)calloc(size, sizeof(long long));
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    transform(cnt, size);
    /* c lies in [-n, n]: remember each answer */
    long long* seen = (long long*)malloc((2 * n + 1) * sizeof(long long));
    for (int i = 0; i <= 2 * n; i++) seen[i] = -1;
    long long* val = (long long*)malloc(size * sizeof(long long));
    for (int x = 0; x < size; x++) {
        long long c = cnt[x] <= n ? cnt[x] : cnt[x] - M;
        if (seen[c + n] < 0) seen[c + n] = walks(c, n, k);
        val[x] = seen[c + n];
    }
    transform(val, size);
    long long inv = 1, base = size, e = M - 2;
    while (e) {
        if (e & 1) inv = inv * base % M;
        base = base * base % M;
        e >>= 1;
    }
    for (int i = 0; i < q; i++) out[i] = val[t[i]] * inv % M;
    free(cnt);
    free(seen);
    free(val);
}

int main(void) {
    int n, q, m, k;
    if (scanf("%d %d %d %d", &n, &q, &m, &k) != 4) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* t = (int*)malloc(q * sizeof(int));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d", &t[i]);
    lever_ways(m, k, a, n, t, q, out);
    for (int i = 0; i < q; i++) printf("%lld ", out[i]);
    printf("\n");
    free(a);
    free(t);
    free(out);
    return 0;
}

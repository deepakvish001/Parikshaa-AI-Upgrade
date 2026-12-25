#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i], b[i] are the crates of shelf i + 1. Writes {count, shelf, m} into out. */
void winning_moves(int n, long long k, const long long* a, const long long* b, long long* out) {
    long long* value = (long long*)malloc(n * sizeof(long long));
    long long* base = (long long*)malloc(n * sizeof(long long));
    long long* top = (long long*)malloc(n * sizeof(long long));
    long long total = 0, chain[200];
    for (int i = 0; i < n; i++) {
        long long big = a[i] > b[i] ? a[i] : b[i], small = a[i] > b[i] ? b[i] : a[i];
        int len = 0;
        while (small) {
            chain[len++] = big / small;
            long long rest = big % small;
            big = small;
            small = rest;
        }
        long long v = 0, h = 0;
        for (int j = len - 1; j >= 0; j--) {
            h = v;
            long long r = chain[j] % (k + 1);
            v = r == 0 ? h : (r <= h ? r - 1 : r);
        }
        value[i] = v, base[i] = h, top[i] = chain[0];
        total ^= v;
    }
    out[0] = out[1] = out[2] = 0;
    for (int i = 0; i < n && total; i++) {
        long long want = value[i] ^ total, q = top[i];
        if (want > k) continue;
        long long place = want == base[i] ? 0 : (want < base[i] ? want + 1 : want);
        if (place >= q) continue;
        long long j = q - 1 - (q - 1 - place) % (k + 1);
        if (q - j > k) continue;
        if (out[0] == 0) out[1] = i + 1, out[2] = q - j;
        out[0]++;
    }
    free(value), free(base), free(top);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &a[i], &b[i]);
    long long out[3];
    winning_moves(n, k, a, b, out);
    printf("%lld %lld %lld\n", out[0], out[1], out[2]);
    free(a), free(b);
    return 0;
}

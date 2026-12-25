#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;
#define MOD ((1ULL << 61) - 1)
static u64 H[200005], PW[200005];

static u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}

static int same(int a, int b, int k) {
    u64 x = (H[a + k] + MOD - mulm(H[a], PW[k])) % MOD;
    u64 y = (H[b + k] + MOD - mulm(H[b], PW[k])) % MOD;
    return x == y;
}

static int fits(const char* s, int lo, int m, int d) {
    int rest = m - d;
    if (same(lo, lo + d, rest)) return 1;
    int a = 0, b = rest;
    while (a < b) {
        int mid = (a + b + 1) / 2;
        if (same(lo, lo + d, mid)) a = mid;
        else b = mid - 1;
    }
    for (int t = 0; t < 2; t++) {
        int p = a + t * d;
        if (p >= m) continue;
        if (p >= d && p + d < m && s[lo + p - d] != s[lo + p + d]) continue;
        int from[3] = {0, p - d + 1 > 0 ? p - d + 1 : 0, p + 1};
        int to[3] = {p - d < rest ? p - d : rest, p < rest ? p : rest, rest};
        int good = 1;
        for (int i = 0; i < 3; i++)
            if (to[i] > from[i] && !same(lo + from[i], lo + from[i] + d, to[i] - from[i])) good = 0;
        if (good) return 1;
    }
    return 0;
}
void smallest_blocks(const char* s, int q, const int* l, const int* r, int* out) {
    int n = strlen(s);
    PW[0] = 1;
    for (int i = 0; i < n; i++) {
        H[i + 1] = (mulm(H[i], 131542391) + s[i]) % MOD;
        PW[i + 1] = mulm(PW[i], 131542391);
    }
    static int list[1000];
    for (int k = 0; k < q; k++) {
        int m = r[k] - l[k] + 1, count = 0;
        for (int d = 1; (long long)d * d <= m; d++)
            if (m % d == 0) list[count++] = d;
        for (int i = count - 1; i >= 0; i--)
            if ((long long)list[i] * list[i] != m) list[count++] = m / list[i];
        for (int i = 0; i < count; i++) {
            int d = list[i];
            if (d == m || fits(s, l[k] - 1, m, d)) {
                out[k] = d;
                break;
            }
        }
    }
}

int main(void) {
    int n, q;
    static char s[200005];
    if (scanf("%d %d %200000s", &n, &q, s) != 3) return 0;
    int* l = malloc(q * sizeof(int));
    int* r = malloc(q * sizeof(int));
    int* out = malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    smallest_blocks(s, q, l, r, out);
    for (int k = 0; k < q; k++) printf("%d\n", out[k]);
    return 0;
}

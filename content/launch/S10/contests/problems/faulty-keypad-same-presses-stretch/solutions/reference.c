#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const unsigned long long MOD = (1ULL << 61) - 1;

static unsigned long long mulmod(unsigned long long x, unsigned long long y) {
    __uint128_t p = (__uint128_t)x * y;
    unsigned long long r = (unsigned long long)(p & MOD) + (unsigned long long)(p >> 61);
    return r >= MOD ? r - MOD : r;
}

/* s: the digits. Question i is (a[i], b[i]), positions start at 1. Write its answer to out[i]. */
void longest_same(const char* s, int q, const int* a, const int* b, int* out) {
    int n = (int)strlen(s);
    unsigned long long base = 1000 + (unsigned long long)(size_t)&n % (MOD - 2000);
    unsigned long long* pref = (unsigned long long*)calloc(n, sizeof(unsigned long long));
    unsigned long long* power = (unsigned long long*)calloc(n, sizeof(unsigned long long));
    power[0] = 1;
    for (int i = 0; i + 1 < n; i++) {
        int step = (s[i + 1] - s[i] + 10) % 10;
        pref[i + 1] = (mulmod(pref[i], base) + step + 1) % MOD;
        power[i + 1] = mulmod(power[i], base);
    }
    for (int t = 0; t < q; t++) {
        int x0 = a[t] - 1, y0 = b[t] - 1;
        int lo = 0, hi = n - 1 - (x0 > y0 ? x0 : y0);
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            unsigned long long x = (pref[x0 + mid] + MOD - mulmod(pref[x0], power[mid])) % MOD;
            unsigned long long y = (pref[y0 + mid] + MOD - mulmod(pref[y0], power[mid])) % MOD;
            if (x == y) lo = mid;
            else hi = mid - 1;
        }
        out[t] = lo + 1;
    }
    free(pref);
    free(power);
}

static char text[100005];
static int qa[50005], qb[50005], res[50005];

int main(void) {
    int n, q;
    if (scanf("%d %d %100001s", &n, &q, text) != 3) return 0;
    for (int i = 0; i < q; i++) if (scanf("%d %d", &qa[i], &qb[i]) != 2) return 0;
    longest_same(text, q, qa, qb, res);
    for (int i = 0; i < q; i++) printf("%d\n", res[i]);
    return 0;
}

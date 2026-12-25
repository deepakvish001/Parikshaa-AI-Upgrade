#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

typedef unsigned long long u64;
#define MODP ((1ULL << 61) - 1)
static u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}
static u64 *h, *pw;
static u64 get(int from, int len) {
    return (h[from + len] + MODP - mulmod(h[from], pw[len])) % MODP;
}

/* query i is (a[i], b[i], m[i]); write its answer into res[i]. */
void missed_letter(const char* page, int q, const int* a, const int* b, const int* m, int* res) {
    int n = (int)strlen(page);
    u64 base = ((u64)time(NULL) * 1000003ULL + (u64)(size_t)&n) % (MODP - 1000) + 500;
    h = (u64*)malloc((n + 1) * sizeof(u64));
    pw = (u64*)malloc((n + 1) * sizeof(u64));
    h[0] = 0;
    pw[0] = 1;
    for (int i = 0; i < n; i++) {
        h[i + 1] = (mulmod(h[i], base) + (u64)page[i]) % MODP;
        pw[i + 1] = mulmod(pw[i], base);
    }
    for (int k = 0; k < q; k++) {
        int x = a[k] - 1, y = b[k] - 1, len = m[k];
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (get(x, mid) == get(y, mid)) lo = mid;
            else hi = mid - 1;
        }
        int p = lo;
        lo = 0;
        hi = len;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (get(x + len + 1 - mid, mid) == get(y + len - mid, mid)) lo = mid;
            else hi = mid - 1;
        }
        res[k] = p + lo - len + 1 > 0 ? p + lo - len + 1 : 0;
    }
    free(h);
    free(pw);
}

int main(void) {
    int n, q;
    static char page[100005];
    if (scanf("%d %d %100004s", &n, &q, page) != 3) return 0;
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    int* m = (int*)malloc(q * sizeof(int));
    int* res = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &a[i], &b[i], &m[i]);
    missed_letter(page, q, a, b, m, res);
    for (int i = 0; i < q; i++) printf("%d\n", res[i]);
    return 0;
}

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
static u64 h[50005], pw[50005];
static const char* s;
static int same(int x, int y, int len) {
    return (h[x + len] + MODP - mulmod(h[x], pw[len])) % MODP == (h[y + len] + MODP - mulmod(h[y], pw[len])) % MODP;
}
static int ahead(int x, int y, int cap) {
    if (cap <= 0 || s[x] != s[y]) return 0;
    int lo = 1, hi = cap;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (same(x, y, mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
static int behind(int x, int y, int cap) {
    if (cap <= 0 || s[x - 1] != s[y - 1]) return 0;
    int lo = 1, hi = cap;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (same(x - mid, y - mid, mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

/* Return the largest half L and write the smallest start into *start (0 0 if none). */
int longest_echo(const char* text, int* start) {
    int n = (int)strlen(text);
    u64 base = ((u64)time(NULL) * 1000003ULL + (u64)(size_t)&n) % (MODP - 1000) + 500;
    s = text;
    pw[0] = 1;
    h[0] = 0;
    for (int i = 0; i < n; i++) {
        h[i + 1] = (mulmod(h[i], base) + (u64)text[i]) % MODP;
        pw[i + 1] = mulmod(pw[i], base);
    }
    for (int half = n / 2; half >= 1; half--) {
        for (int x = 0; x < n - half; x += half) {
            int y = x + half;
            int right = half < n - y ? half : n - y, left = half < x ? half : x;
            int f0 = ahead(x, y, right);
            int f1 = f0 == right ? f0 : f0 + 1 + ahead(x + f0 + 1, y + f0 + 1, right - f0 - 1);
            int b0 = behind(x, y, left);
            int b1 = b0 == left ? b0 : b0 + 1 + behind(x - b0 - 1, y - b0 - 1, left - b0 - 1);
            int best = -1;
            int d = b0 < half - 1 ? b0 : half - 1;
            if (d >= half - f1) best = d;
            d = b1 < half - 1 ? b1 : half - 1;
            if (d >= half - f0 && d > best) best = d;
            if (best >= 0) {
                *start = x - best + 1;
                return half;
            }
        }
    }
    *start = 0;
    return 0;
}

int main(void) {
    int n;
    static char text[50005];
    if (scanf("%d %50004s", &n, text) != 2) return 0;
    int start;
    int half = longest_echo(text, &start);
    printf("%d %d\n", half, start);
    return 0;
}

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
static u64 *pw, *hp, *hl;
static int same(int at, int j, int len) {
    u64 a = (hp[at + len] + MODP - mulmod(hp[at], pw[len])) % MODP;
    u64 b = (hl[j + len] + MODP - mulmod(hl[j], pw[len])) % MODP;
    return a == b;
}

/* Return the number of good starts and write the smallest good start (or 0) into *first. */
int blot_matches(const char* proof, const char* line, int k, int w, int* first) {
    int n = (int)strlen(proof), m = (int)strlen(line);
    u64 base = ((u64)time(NULL) * 1000003ULL + (u64)(size_t)&n) % (MODP - 1000) + 500;
    pw = (u64*)malloc((n + 1) * sizeof(u64));
    hp = (u64*)malloc((n + 1) * sizeof(u64));
    hl = (u64*)malloc((m + 1) * sizeof(u64));
    pw[0] = 1;
    hp[0] = 0;
    hl[0] = 0;
    for (int i = 0; i < n; i++) {
        pw[i + 1] = mulmod(pw[i], base);
        hp[i + 1] = (mulmod(hp[i], base) + (u64)proof[i]) % MODP;
    }
    for (int i = 0; i < m; i++) hl[i + 1] = (mulmod(hl[i], base) + (u64)line[i]) % MODP;
    int total = 0;
    *first = 0;
    for (int i = 0; i + m <= n; i++) {
        long long j = 0;
        int left = k, good = 1;
        while (j < m) {
            int at = i + (int)j;
            if (proof[at] == line[j]) {
                int lo = 1, hi = m - (int)j;
                if (same(at, (int)j, hi)) break;
                hi--;
                while (lo < hi) {
                    int mid = (lo + hi + 1) / 2;
                    if (same(at, (int)j, mid)) lo = mid;
                    else hi = mid - 1;
                }
                j += lo;
            }
            if (left == 0) {
                good = 0;
                break;
            }
            left--;
            j += w;
        }
        if (good) {
            total++;
            if (*first == 0) *first = i + 1;
        }
    }
    free(pw);
    free(hp);
    free(hl);
    return total;
}

int main(void) {
    int n, m, k, w;
    static char proof[100005], line[100005];
    if (scanf("%d %d %d %d %100004s %100004s", &n, &m, &k, &w, proof, line) != 6) return 0;
    int first;
    int total = blot_matches(proof, line, k, w, &first);
    printf("%d %d\n", total, first);
    return 0;
}

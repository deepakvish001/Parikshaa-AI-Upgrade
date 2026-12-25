#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;
#define MOD ((1ULL << 61) - 1)

static u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}

static int by_value(const void* a, const void* b) {
    u64 x = *(const u64*)a, y = *(const u64*)b;
    return (x > y) - (x < y);
}

static int first_at_least(const u64* a, int n, u64 v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
long long count_stutters(int n, char** words) {
    u64* key = malloc(n * sizeof(u64));
    u64** pre = malloc(n * sizeof(u64*));
    int* len = malloc(n * sizeof(int));
    int top = 0;
    for (int w = 0; w < n; w++) {
        len[w] = strlen(words[w]);
        if (len[w] > top) top = len[w];
        pre[w] = malloc((len[w] + 1) * sizeof(u64));
        pre[w][0] = 0;
        for (int i = 0; i < len[w]; i++) pre[w][i + 1] = (mulm(pre[w][i], 131542391) + words[w][i]) % MOD;
        key[w] = pre[w][len[w]];
    }
    u64* power = malloc((top + 1) * sizeof(u64));
    power[0] = 1;
    for (int i = 0; i < top; i++) power[i + 1] = mulm(power[i], 131542391);
    qsort(key, n, sizeof(u64), by_value);
    long long total = 0, run = 0;
    for (int i = 1; i < n; i++) {
        run = key[i] == key[i - 1] ? run + 1 : 0;
        total += run;
    }
    for (int w = 0; w < n; w++) {
        u64* p = pre[w];
        int m = len[w];
        for (int k = 1; k <= (m - 1) / 2; k++) {
            if (p[k] == (p[m] + MOD - mulm(p[m - k], power[k])) % MOD) {
                u64 middle = (p[m - k] + MOD - mulm(p[k], power[m - 2 * k])) % MOD;
                total += first_at_least(key, n, middle + 1) - first_at_least(key, n, middle);
            }
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** words = malloc(n * sizeof(char*));
    static char buf[400005];
    for (int i = 0; i < n; i++) {
        scanf("%400000s", buf);
        words[i] = strcpy(malloc(strlen(buf) + 1), buf);
    }
    printf("%lld\n", count_stutters(n, words));
    return 0;
}

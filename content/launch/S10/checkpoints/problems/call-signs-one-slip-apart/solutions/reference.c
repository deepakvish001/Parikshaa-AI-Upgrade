#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

static int by_value(const void* a, const void* b) {
    u64 x = *(const u64*)a, y = *(const u64*)b;
    return x < y ? -1 : x > y;
}

static u64 pack(const char* s) {
    u64 code = 0;
    for (int i = 0; s[i]; i++) {
        u64 v = s[i] <= '9' ? s[i] - '0' + 1 : s[i] - 'A' + 11;
        code |= v << (6 * i);
    }
    return code;
}

static int below(const u64* all, int n, u64 x) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (all[mid] < x) low = mid + 1;
        else high = mid;
    }
    return low;
}
long long close_calls(int n, char signs[][9]) {
    u64* all = (u64*)malloc(n * sizeof(u64));
    u64* keys = (u64*)malloc(n * sizeof(u64));
    for (int k = 0; k < n; k++) all[k] = pack(signs[k]);
    qsort(all, n, sizeof(u64), by_value);
    long long total = 0;
    for (int i = 0; i < 8; i++) {
        u64 star = 63ULL << (6 * i);
        int m = 0;
        for (int k = 0; k < n; k++)
            if (all[k] & star) keys[m++] = all[k] | star;
        qsort(keys, m, sizeof(u64), by_value);
        long long run = 0;
        for (int k = 0; k < m; k++) {
            if (k == 0 || keys[k] != keys[k - 1]) run = 0;
            total += run;
            run++;
        }
        run = 0;
        u64 previous = 0;
        for (int k = 0; k < n; k++) {
            if (!(all[k] & star)) continue;
            if (all[k] != previous) run = 0;
            previous = all[k];
            total -= run;
            run++;
        }
    }
    for (int k = 0; k < n; k++) {
        u64 x = all[k];
        for (int i = 0; i < 8; i++) {
            u64 here = (x >> (6 * i)) & 63;
            if (!here) break;
            u64 next_char = (x >> (6 * i + 6)) & 63;
            if (next_char && here < next_char) {
                u64 y = x ^ ((here ^ next_char) << (6 * i)) ^ ((here ^ next_char) << (6 * i + 6));
                total += below(all, n, y + 1) - below(all, n, y);
            }
            if (i == 0 || here != ((x >> (6 * i - 6)) & 63)) {
                u64 y = (x & ((1ULL << (6 * i)) - 1)) | ((x >> (6 * i + 6)) << (6 * i));
                total += below(all, n, y + 1) - below(all, n, y);
            }
        }
    }
    free(all);
    free(keys);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*signs)[9] = malloc(n * sizeof(*signs));
    for (int k = 0; k < n; k++) scanf("%8s", signs[k]);
    printf("%lld\n", close_calls(n, signs));
    free(signs);
    return 0;
}

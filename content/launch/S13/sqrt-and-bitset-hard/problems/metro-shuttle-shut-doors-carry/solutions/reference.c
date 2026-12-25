#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

static void or_shifted(const u64* from, u64* to, int words, int by) {
    int w = by >> 6, b = by & 63;
    if (w >= words) return;
    if (b == 0) {
        for (int i = w; i < words; i++) to[i] |= from[i - w];
        return;
    }
    to[w] |= from[0] << b;
    for (int i = w + 1; i < words; i++) to[i] |= from[i - w] << b | from[i - w - 1] >> (64 - b);
}

/* stops[i] = {a, b, kind number from 1}. Returns the number of different minutes. */
int door_minutes(int d, int T, int p, char (*kinds)[64], int n, int (*stops)[3]) {
    int words = (T >> 6) + 1;
    u64 tail = ~0ULL >> (63 - (T & 63));
    u64* shut = (u64*)calloc((size_t)p * words, sizeof(u64));
    u64* now = (u64*)calloc(words, sizeof(u64));
    u64* after = (u64*)calloc(words, sizeof(u64));
    for (int k = 0; k < p; k++) {
        int len = (int)strlen(kinds[k]);
        for (int x = 0; x <= T; x++) {
            if (kinds[k][x % len] == 'X') shut[(size_t)k * words + (x >> 6)] |= 1ULL << (x & 63);
        }
    }
    for (int x = 0; x <= d; x++) now[x >> 6] |= 1ULL << (x & 63);
    for (int s = 0; s < n; s++) {
        memset(after, 0, words * sizeof(u64));
        or_shifted(now, after, words, stops[s][0]);
        or_shifted(now, after, words, stops[s][1]);
        after[words - 1] &= tail;
        const u64* wall = shut + (size_t)(stops[s][2] - 1) * words;
        u64 carry = 0;
        for (int i = 0; i < words; i++) {
            u64 sum = (after[i] & wall[i]) + wall[i];
            u64 over = sum < wall[i];
            sum += carry;
            over |= sum < carry;
            carry = over;
            after[i] = (after[i] | sum) & ~wall[i];
        }
        after[words - 1] &= tail;
        u64* swap = now;
        now = after;
        after = swap;
    }
    int minutes = 0;
    for (int i = 0; i < words; i++) minutes += __builtin_popcountll(now[i]);
    free(shut); free(now); free(after);
    return minutes;
}

int main(void) {
    int n, p, d, T;
    static char kinds[10][64];
    if (scanf("%d %d %d %d", &n, &p, &d, &T) != 4) return 0;
    for (int i = 0; i < p; i++) {
        if (scanf("%63s", kinds[i]) != 1) return 0;
    }
    int (*stops)[3] = malloc(n * sizeof(*stops));
    for (int i = 0; i < n; i++) {
        if (scanf("%d %d %d", &stops[i][0], &stops[i][1], &stops[i][2]) != 3) return 0;
    }
    printf("%d\n", door_minutes(d, T, p, kinds, n, stops));
    free(stops);
    return 0;
}

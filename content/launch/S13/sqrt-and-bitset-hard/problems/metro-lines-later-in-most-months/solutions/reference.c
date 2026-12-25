#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define WORDS 16
#define CHUNK (WORDS * 64)
typedef unsigned long long u64;
static u64 table[7][CHUNK + 1][WORDS];

static int by_value(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

/* delay[x * m + d] is the delay of line x in month d. Write the n answers. */
void lines_beaten(int n, int m, int t, const int* delay, int* beaten) {
    int* order = (int*)malloc((size_t)n * m * sizeof(int));
    int* spot = (int*)malloc((size_t)n * m * sizeof(int));
    long long* keys = (long long*)malloc(n * sizeof(long long));
    for (int d = 0; d < m; d++) {
        for (int x = 0; x < n; x++) keys[x] = (long long)(50000 - delay[x * m + d]) * n + x;
        qsort(keys, n, sizeof(long long), by_value);
        for (int i = 0; i < n; i++) order[d * n + i] = (int)(keys[i] % n);
    }
    int need = 8 - t;
    for (int low = 0; low < n; low += CHUNK) {
        int high = low + CHUNK < n ? low + CHUNK : n;
        for (int d = 0; d < m; d++) {
            memset(table[d][0], 0, sizeof(table[d][0]));
            int have = 0, shown = 0, last = -1;
            for (int i = 0; i < n; i++) {
                int y = order[d * n + i];
                if (delay[y * m + d] != last) {
                    shown = have;
                    last = delay[y * m + d];
                }
                spot[y * m + d] = shown;
                if (low <= y && y < high) {
                    memcpy(table[d][have + 1], table[d][have], sizeof(table[d][0]));
                    have++;
                    table[d][have][(y - low) >> 6] |= 1ULL << ((y - low) & 63);
                }
            }
        }
        for (int x = 0; x < n; x++) {
            u64 ones[WORDS], twos[WORDS], fours[WORDS], yes[WORDS];
            for (int w = 0; w < WORDS; w++) {
                ones[w] = need & 1 ? ~0ULL : 0;
                twos[w] = need & 2 ? ~0ULL : 0;
                fours[w] = need & 4 ? ~0ULL : 0;
                yes[w] = 0;
            }
            for (int d = 0; d < m; d++) {
                const u64* mask = table[d][spot[x * m + d]];
                for (int w = 0; w < WORDS; w++) {
                    u64 carry = ones[w] & mask[w];
                    ones[w] ^= mask[w];
                    u64 more = twos[w] & carry;
                    twos[w] ^= carry;
                    yes[w] |= fours[w] & more;
                    fours[w] ^= more;
                }
            }
            for (int w = 0; w < WORDS; w++) beaten[x] += __builtin_popcountll(yes[w]);
        }
    }
    free(order); free(spot); free(keys);
}

int main(void) {
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    int* delay = (int*)malloc((size_t)n * m * sizeof(int));
    int* beaten = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n * m; i++) {
        if (scanf("%d", &delay[i]) != 1) return 0;
    }
    lines_beaten(n, m, t, delay, beaten);
    for (int x = 0; x < n; x++) printf("%d\n", beaten[x]);
    free(delay); free(beaten);
    return 0;
}

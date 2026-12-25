#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define WORDS 13
typedef unsigned long long u64;
static u64 ground[800][WORDS], fly[800][WORDS];

/* road[i][j] is 'G', 'F' or '.'. Returns the sum of trip lengths and writes the pairs without a trip. */
long long learner_trips(int n, char (*road)[801], long long* missing) {
    long long total = 0;
    *missing = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (road[i][j] == 'G') ground[i][j >> 6] |= 1ULL << (j & 63);
            if (road[i][j] == 'F') fly[i][j >> 6] |= 1ULL << (j & 63);
        }
    }
    for (int s = 0; s < n; s++) {
        u64 now_free[WORDS] = {0}, flown[WORDS] = {0}, seen_free[WORDS] = {0}, seen_flown[WORDS] = {0}, seen[WORDS] = {0};
        now_free[s >> 6] = seen_free[s >> 6] = seen[s >> 6] = 1ULL << (s & 63);
        int have = 1, length = 0, more = 1;
        while (more && have < n) {
            u64 by_ground[WORDS] = {0}, by_fly[WORDS] = {0};
            length++;
            for (int w = 0; w < WORDS; w++) {
                for (u64 x = now_free[w]; x; x &= x - 1) {
                    int v = (w << 6) + __builtin_ctzll(x);
                    for (int y = 0; y < WORDS; y++) {
                        by_ground[y] |= ground[v][y];
                        by_fly[y] |= fly[v][y];
                    }
                }
                for (u64 x = flown[w]; x; x &= x - 1) {
                    int v = (w << 6) + __builtin_ctzll(x);
                    for (int y = 0; y < WORDS; y++) by_ground[y] |= ground[v][y];
                }
            }
            int fresh = 0;
            more = 0;
            for (int y = 0; y < WORDS; y++) {
                now_free[y] = by_ground[y] & ~seen_free[y];
                seen_free[y] |= now_free[y];
                flown[y] = by_fly[y] & ~(seen_free[y] | seen_flown[y]);
                seen_flown[y] |= flown[y];
                u64 now = now_free[y] | flown[y];
                if (now) more = 1;
                fresh += __builtin_popcountll(now & ~seen[y]);
                seen[y] |= now;
            }
            total += (long long)length * fresh;
            have += fresh;
        }
        *missing += n - have;
    }
    return total;
}

int main(void) {
    static char road[800][801];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%800s", road[i]) != 1) return 0;
    }
    long long missing;
    long long total = learner_trips(n, road, &missing);
    printf("%lld %lld\n", total, missing);
    return 0;
}

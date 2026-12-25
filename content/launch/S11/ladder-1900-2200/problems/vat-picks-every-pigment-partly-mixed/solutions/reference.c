#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long worth[100001];
static int room[1 << 15];

/* counts has size entries; the space after it holds the smaller tables. */
static long long solve(int* counts, int size, int* space) {
    if (size == 1) return worth[counts[0]];
    int half = size / 2;
    for (int i = 0; i < half; i++) space[i] = counts[i] + counts[i + half];
    long long free_part = solve(space, half, space + half);
    long long low = solve(counts, half, space);
    long long high = solve(counts + half, half, space);
    return (free_part - low - high) % MOD;
}

/* vats are masks below 2^k. Returns the number of well shaded groups mod 1000000007. */
long long count_picks(int k, int n, const int* vats) {
    static int counts[1 << 13];
    for (int i = 1; i <= n; i++) worth[i] = (2 * worth[i - 1] + 1) % MOD;
    for (int i = 0; i < n; i++) counts[vats[i]]++;
    return (solve(counts, 1 << k, room) % MOD + MOD) % MOD;
}

int main(void) {
    static int vats[100000];
    int k, n;
    if (scanf("%d %d", &k, &n) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &vats[i]);
    printf("%lld\n", count_picks(k, n, vats));
    return 0;
}

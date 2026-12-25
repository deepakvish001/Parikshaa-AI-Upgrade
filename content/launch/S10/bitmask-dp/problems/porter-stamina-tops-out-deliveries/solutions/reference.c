#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* need[i] and food[i] belong to village i (0-based). Returns the parcels and writes the stamina left. */
int best_round(int n, long long cap, long long start, const long long* need, const long long* food, long long* left) {
    long long* best = (long long*)malloc(sizeof(long long) << n);
    for (int mask = 0; mask < (1 << n); mask++) best[mask] = -1;
    best[0] = start;
    int count = 0;
    *left = start;
    for (int mask = 0; mask < (1 << n); mask++) {
        long long now = best[mask];
        if (now < 0) continue;
        int done = __builtin_popcount(mask);
        if (done > count || (done == count && now > *left)) {
            count = done;
            *left = now;
        }
        for (int i = 0; i < n; i++) {
            if ((mask >> i & 1) || now < need[i]) continue;
            long long after = now - need[i] + food[i];
            if (after > cap) after = cap;
            if (after > best[mask | 1 << i]) best[mask | 1 << i] = after;
        }
    }
    free(best);
    return count;
}

int main(void) {
    int n;
    long long cap, start, need[20], food[20], left;
    if (scanf("%d %lld %lld", &n, &cap, &start) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &need[i], &food[i]);
    int count = best_round(n, cap, start, need, food, &left);
    printf("%d %lld\n", count, left);
    return 0;
}

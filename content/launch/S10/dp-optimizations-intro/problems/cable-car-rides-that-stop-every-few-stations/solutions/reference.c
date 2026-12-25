#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The car at station i (0-indexed) stops every s[i] stations, at most m[i] times. Returns the trips to n - 1. */
int count_trips(int n, const int* s, const int* m) {
    const int MOD = 1000000007;
    enum { LIMIT = 80, SIZE = 50005 };
    static int diff[LIMIT + 1][SIZE];
    static int direct[SIZE], ways[SIZE];
    for (int i = 0; i < n; i++) {
        long long total = direct[i] + (i == 0);
        for (int step = 1; step <= LIMIT; step++) {
            if (step <= i) diff[step][i] = (diff[step][i] + diff[step][i - step]) % MOD;
            total += diff[step][i];
        }
        ways[i] = (int)(total % MOD);
        if (i == n - 1) break;
        int step = s[i];
        int last = (n - 1 - i) / step;
        if (m[i] < last) last = m[i];
        if (last == 0) continue;
        if (step <= LIMIT) {
            diff[step][i + step] = (diff[step][i + step] + ways[i]) % MOD;
            long long end = i + (long long)(last + 1) * step;
            if (end < n) diff[step][end] = (diff[step][end] - ways[i] + MOD) % MOD;
        } else {
            for (int t = 1; t <= last; t++) {
                int at = i + t * step;
                direct[at] = (direct[at] + ways[i]) % MOD;
            }
        }
    }
    return ways[n - 1];
}

int main(void) {
    int n;
    static int s[50005], m[50005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &s[i], &m[i]);
    printf("%d\n", count_trips(n, s, m));
    return 0;
}

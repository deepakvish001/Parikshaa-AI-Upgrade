#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long fact[1000001], inverse[1000001];
static int moves, start, finish;

static long long band(int low, int high) {
    if (!(low <= start && start <= high && low <= finish && finish <= high)) return 0;
    int n = moves;
    long long a = start - low, b = finish - low, period = 2LL * (high - low + 2), total = 0;
    for (int turn = 0; turn < 2; turn++) {
        long long shift = turn == 0 ? b - a : b + a + 2;
        for (long long move = ((shift + n) % period + period) % period - n; move <= n; move += period) {
            if ((n + move) & 1) continue;
            long long up = (n + move) / 2;
            long long ways = inverse[up] * inverse[n - up] % MOD;
            total = (total + (turn == 0 ? ways : MOD - ways)) % MOD;
        }
    }
    return total * fact[n] % MOD;
}

/* Levels 0..h, start s, end e, n moves of +1 or -1. Returns the count mod 1000000007. */
long long count_days(int n, int h, int s, int e) {
    moves = n;
    start = s;
    finish = e;
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[n], power = MOD - 2, result = 1;
    while (power) {
        if (power & 1) result = result * base % MOD;
        base = base * base % MOD;
        power >>= 1;
    }
    inverse[n] = result;
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    long long answer = band(0, h);
    answer += MOD - band(1, h);
    answer += MOD - band(0, h - 1);
    answer += band(1, h - 1);
    return answer % MOD;
}

int main(void) {
    int n, h, s, e;
    if (scanf("%d %d %d %d", &n, &h, &s, &e) != 4) return 0;
    printf("%lld\n", count_days(n, h, s, e));
    return 0;
}
